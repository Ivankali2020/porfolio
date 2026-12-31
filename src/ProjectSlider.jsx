import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'

const asset = (path) => import.meta.env.BASE_URL + path
const pad = (n) => String(n).padStart(2, '0')
const MAX_DOTS = 10 // longer sliders show the slide's label instead of dots
const AUTO_MS = 3500 // time each slide stays up while auto-sliding

// Image slider. It slides on its own, pausing while hovered, focused, off-screen or maximized.
// Arrows (shown on hover), dots, swipe and arrow keys change the slide;
// the corner button (or a double-click) maximizes it, and Esc or the same button minimizes it.
//   images — file paths, or { src, alt, full, label } objects; `full` is a sharper file that is
//            only downloaded once the slider is maximized
//   ratio  — width ÷ height of the frame (1.6 = landscape screenshots, 0.707 = A4 portrait)
//   bigRatio — ratio of the maximized frame, if different
//   small  — compact controls for a thumbnail-sized slider
export default function ProjectSlider({ images: list, title, ratio = 1.6, bigRatio = ratio, small = false }) {
  const images = list.map((item, i) =>
    typeof item === 'string' ? { src: item, alt: `${title} — image ${i + 1}` } : item,
  )
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const rootRef = useRef(null)
  const dragStart = useRef(null)
  const count = images.length

  // Only the current slide and its neighbours get an <img>, so long sliders load as you go.
  const isNear = (i) => {
    const d = Math.abs(i - index)
    return Math.min(d, count - d) <= 1
  }

  const go = useCallback((step) => setIndex((i) => (i + step + count) % count), [count])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden' // keep the page still behind the maximized view
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, go])

  // only auto-slide while the slider is actually on screen
  useEffect(() => {
    const el = rootRef.current
    if (!el || !('IntersectionObserver' in window)) return setVisible(true)
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // auto-slide; the timer restarts whenever the slide changes
  useEffect(() => {
    if (open || paused || !visible || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => go(1), AUTO_MS)
    return () => clearTimeout(id)
  }, [index, open, paused, visible, count, go])

  const onPointerDown = (e) => { dragStart.current = e.clientX }
  const onPointerUp = (e) => {
    if (dragStart.current === null) return
    const dx = e.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  const frame = (big) => (
    <div
      className={`slider ${big ? 'slider--big' : small ? 'slider--small' : ratio < 0.6 ? 'slider--phone' : ''}`}
      style={{ '--ar': big ? bigRatio : ratio }}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} images`}
      tabIndex={big ? -1 : 0}
      ref={big ? undefined : rootRef}
      onPointerEnter={big ? undefined : () => setPaused(true)}
      onPointerLeave={big ? undefined : () => setPaused(false)}
      onFocus={big ? undefined : () => setPaused(true)}
      onBlur={big ? undefined : () => setPaused(false)}
      onKeyDown={big ? undefined : onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onDoubleClick={() => setOpen(!big)}
    >
      <div className="slider-track" style={{ transform: `translateX(${-index * 100}%)` }}>
        {images.map(({ src, alt, full }, i) => (
          <div className="slide" key={src} aria-hidden={i !== index}>
            {isNear(i) && (
              <img
                src={asset(big && full ? full : src)}
                // the small version shows behind the sharp one until it has loaded
                style={big && full ? { background: `url("${asset(src)}") center / contain no-repeat` } : undefined}
                alt={alt}
                loading="lazy"
                draggable={false}
              />
            )}
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button type="button" className="slider-btn slider-btn--prev" onClick={() => go(-1)} aria-label="Previous image">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="slider-btn slider-btn--next" onClick={() => go(1)} aria-label="Next image">
            <ChevronRight aria-hidden="true" />
          </button>
        </>
      )}
      <button
        type="button"
        className="slider-btn slider-btn--size"
        onClick={() => setOpen(!big)}
        aria-label={big ? 'Minimize image' : 'Maximize image'}
      >
        {big ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
      </button>

      <div className="slider-foot">
        <span className="slider-count">{pad(index + 1)} / {pad(count)}</span>
        {count > MAX_DOTS ? (
          images[index].label && <span className="slider-count">{images[index].label}</span>
        ) : <div className="slider-dots">
          {images.map(({ src }, i) => (
            <button
              type="button"
              key={src}
              className={i === index ? 'is-on' : ''}
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>}
      </div>
    </div>
  )

  return (
    <>
      {frame(false)}
      {open &&
        createPortal(
          <div
            className="lightbox"
            data-lenis-prevent
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
          >
            {frame(true)}
          </div>,
          document.body,
        )}
    </>
  )
}

// Several sliders in one spot, with a switch to choose which one shows.
//   groups — [{ label, images, ratio?, bigRatio? }]
export function ProjectGallery({ groups, title }) {
  const [active, setActive] = useState(0)
  const { label, ...slider } = groups[active]
  const shown = useRef(active)
  // groups can differ in height, so scroll animations further down need new positions
  useEffect(() => {
    if (shown.current === active) return
    shown.current = active
    ScrollTrigger.refresh()
  }, [active])
  return (
    <>
      <div className="gallery-tabs" role="group" aria-label={`${title} screens`}>
        {groups.map((g, i) => (
          <button type="button" key={g.label} aria-pressed={i === active} onClick={() => setActive(i)}>
            {g.label} <span>{g.images.length}</span>
          </button>
        ))}
      </div>
      <ProjectSlider key={label} {...slider} title={`${title} — ${label}`} />
    </>
  )
}
