import { useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'

// Download links for the newest GitHub release of an Android app.
// The GitHub API supplies the version, size and file links. Until it answers, or if it can't
// (offline, or over its limit of 60 requests an hour), the links use GitHub's own
// "latest release" address, so they always download the newest version.
//   repo — 'owner/name'
//   main, older — APK file names for 64-bit and 32-bit phones
export default function ReleaseDownload({ repo, main, older }) {
  const [release, setRelease] = useState(null)
  const ref = useRef(null)

  // ask GitHub only when the visitor gets near the button
  useEffect(() => {
    const abort = new AbortController()
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      fetch(`https://api.github.com/repos/${repo}/releases/latest`, { signal: abort.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then(setRelease)
        .catch(() => {}) // the fallback links still work
    }, { rootMargin: '600px' })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      abort.abort()
    }
  }, [repo])

  const find = (name) => release?.assets?.find((a) => a.name === name)
  const href = (name) =>
    find(name)?.browser_download_url ?? `https://github.com/${repo}/releases/latest/download/${name}`
  const size = find(main)?.size
  const details = [release?.tag_name, size && `${Math.round(size / 1e6)} MB`].filter(Boolean).join(' · ')

  return (
    <div className="download" ref={ref}>
      <a className="download-btn" href={href(main)}>
        <Download aria-hidden="true" />
        <span>Download for Android</span>
        {details && <small>{details}</small>}
      </a>
      <a className="download-alt" href={href(older)}>Older phone? Get the 32-bit version</a>
    </div>
  )
}
