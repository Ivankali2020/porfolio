// All copy on the page lives here — edit this file to update the site.

export const profile = {
  name: 'Aung Pyae Phyo',
  role: 'Web & Mobile Developer',
  location: 'Taunggyi, Myanmar',
  email: 'ap1548999@gmail.com',
  github: 'https://github.com/Ivankali2020',
  githubHandle: 'Ivankali2020',
  intro:
    'Backend developer building Laravel platforms, Filament panels and Flutter apps — from multi-tenant e-commerce and LMS platforms to offline point-of-sale.',
  about: [
    'I am an ambitious developer with a mature, responsible approach to every task I take on. I work well with others, and I care about delivering on time and to a high standard.',
    'I trained as a teacher and studied English literature before changing careers in 2020. That path left me with clear communication, structured thinking and patience — habits I now bring to code reviews, cross-border teamwork and the products I ship.',
  ],
  stats: [
    { value: '5+', label: 'Years building for the web', more: 'Working with Laravel professionally since May 2021.' },
    { value: '3', label: 'Languages — PHP, JavaScript, Dart', more: 'PHP for backends, JavaScript for interfaces, Dart for Flutter apps.' },
    { value: '2', label: 'Self-initiated products shipped', more: 'A multi-vendor commerce platform and an offline point-of-sale app.' },
  ],
}

// `icon` picks the logo shown on the right of each row — see src/skillIcons.jsx for the list.
export const skills = [
  {
    title: 'Backend',
    items: [
      { name: 'Laravel framework', icon: 'laravel' },
      { name: 'Filament', icon: 'filament' },
      { name: 'RESTful API development', icon: 'api' },
      { name: 'MySQL database management', icon: 'mysql' },
      { name: 'Git version control', icon: 'git' },
      { name: 'Testing & debugging', icon: 'testing' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    items: [
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Vue', icon: 'vue' },
      { name: 'Livewire', icon: 'livewire' },
      { name: 'Flutter', icon: 'flutter' },
    ],
  },
  {
    title: 'Ways of working',
    items: [
      { name: 'Problem-solving', icon: 'idea' },
      { name: 'Strong attention to detail', icon: 'detail' },
      { name: 'Teamwork & communication', icon: 'team' },
      { name: 'Code review', icon: 'review' },
    ],
  },
]

export const marquee = [
  'Laravel', 'Filament', 'Livewire', 'PHP', 'MySQL', 'REST APIs', 'React', 'Vue',
  'JavaScript', 'Flutter', 'Dart', 'Tailwind CSS', 'Pest', 'WordPress', 'kintone', 'Git',
]

export const experience = [
  {
    role: 'Backend Developer',
    company: 'Coosy Japan — Myanmar branch',
    logo: 'logos/coosy.png',
    url: 'https://coosy.co.jp/',
    period: 'Jun 2024 — Present',
    points: [
      'Build custom-designed WordPress sites with SEO optimisation.',
      'Collaborate daily with the Japanese team.',
      'Write to Japanese-standard design rules and CSS conventions such as BEM.',
      'Develop custom web pages with Filament and Livewire.',
      'Build in-house applications through kintone customisation.',
      'Learning AWS services for deploying test servers.',
    ],
  },
  {
    role: 'Laravel Developer',
    company: 'APP.COM.MM Company Limited',
    logo: 'logos/appcommm.jpg',
    url: 'https://app.com.mm/',
    period: '2023 — May 2024',
    points: [
      'Developed and maintained web applications on the Laravel framework.',
      'Implemented backend logic, database schemas and RESTful APIs.',
      'Applied advanced Eloquent ORM: eager and lazy loading, relationships, model scopes, custom accessors and mutators.',
      'Used Laravel Queues and Horizon for asynchronous and background processing.',
      'Conducted code reviews and gave feedback to team members.',
      'Began learning Flutter for mobile development.',
    ],
  },
  {
    role: 'Junior Laravel Developer',
    company: 'APP.COM.MM Company Limited',
    logo: 'logos/appcommm.jpg',
    url: 'https://app.com.mm/',
    period: 'May 2021 — 2023',
    points: [
      'Assisted senior developers in building and maintaining Laravel projects.',
      'Worked on frontend tasks in HTML, CSS and JavaScript.',
      'Contributed to the design and development of RESTful APIs.',
      'Wrote unit tests and took part in bug fixing.',
    ],
  },
]

// Screens of a project as [file name, label]. Each has a small WebP in thumb/
// (shown on the page) and a sharp one in full/ (loaded only when the slider is maximized).
const screens = (project, name, group, list) =>
  list.map(([file, label]) => ({
    src: `projects/${project}/thumb/${group}/${file}.webp`,
    full: `projects/${project}/full/${group}/${file}.webp`,
    label,
    alt: `${name} — ${label}`,
  }))

const PHONE = 1080 / 2340 // width ÷ height of the POS app's screenshots

export const projects = [
  {
    // `gallery` = several sliders behind a switch; use `images` for a single one.
    gallery: [
      {
        label: 'Admin panel',
        images: screens('distribution', 'SY Distribution', 'admin', [
          ['02-dashboard', 'Dashboard'],
          ['02-dashboard-charts', 'Sales charts'],
          ['03-orders', 'Orders'],
          ['04-new-order', 'New order'],
          ['05-order-items', 'Order items'],
          ['06-customers', 'Customers'],
          ['07-products', 'Products'],
          ['08-product-detail', 'Product detail'],
          ['09-categories', 'Categories'],
          ['10-brands', 'Brands'],
          ['11-units', 'Units'],
          ['12-batches', 'Batches'],
          ['13-stock-flow', 'Stock flow'],
          ['14-suppliers', 'Suppliers'],
          ['15-stock-received', 'Stock received'],
          ['16-stock-received-detail', 'Goods received note'],
          ['17-payments', 'Payments'],
          ['19-cash-registers', 'Cash registers'],
          ['20-cash-register-detail', 'Cash register detail'],
          ['21-cash-ledger', 'Cash ledger'],
          ['22-digital-payments', 'Digital payments'],
          ['23-staff', 'Staff'],
          ['24-staff-details', 'Staff details'],
          ['01-login', 'Admin sign-in'],
        ]),
      },
      {
        label: 'Salesman app',
        ratio: 780 / 1688, // phone-shaped frame
        images: screens('distribution', 'SY Distribution', 'app', [
          ['03-home', 'Home'],
          ['04-sell', 'New sale'],
          ['05-orders', 'Orders'],
          ['06-order-detail', 'Order detail'],
          ['07-products', 'Products'],
          ['08-product-detail', 'Product detail'],
          ['09-customers', 'Customers'],
          ['10-customer-detail', 'Customer detail'],
          ['11-cash', 'My cash'],
          ['12-me', 'Profile'],
          ['01-login', 'Passkey sign-in'],
          ['02-login-password', 'Password sign-in'],
        ]),
      },
    ],
    title: 'Food Distribution POS & Batch Management System',
    stack: ['Laravel 13', 'PHP 8.4', 'Filament 5', 'Livewire 4', 'Inertia 3', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Pest 5'],
    summary:
      'A back-office and mobile sales platform for a Myanmar food distributor, SY Distribution. Admins and warehouse staff run stock, sales and finance from a desktop panel, while route salesmen sell, collect payments and track their cash from a bilingual English/Burmese phone app.',
    points: [
      'Batch-based inventory with expiry dates and First-Expired-First-Out (FEFO) selling, backed by a stock movement ledger for goods received, sales, returns, adjustments and write-offs.',
      'Filament admin panel with role-based permissions for admins, warehouse staff and salesmen; each salesman sees only their own orders and cash registers.',
      'Point of sale with single and bulk packs, live stock checks, split payments, customer credit limits and printable invoices.',
      'Installable salesman app built with Inertia and React: passkey sign-in, new sales, customer visits, credit collection, returns, expenses and invoice sharing, in English or Burmese.',
      'Cash registers for each route salesman with opening float, expenses, refunds, closing count, variance and admin verification, plus a separate check of digital payments such as KBZPay and WavePay.',
      'Sales dashboard with trends, profit, a salesman leaderboard and township breakdowns, plus Excel exports and product import.',
      'Business rules kept in shared services used by both the panel and the app, with database transactions and row locking, covered by Pest tests.',
    ],
    flow: [
      ['Set up', 'An admin adds staff, products, packs, prices, customers and credit limits, and assigns products to salesmen.'],
      ['Receive stock', 'Warehouse staff record goods from a supplier; receiving them creates batches with a cost price and expiry date.'],
      ['Open the day', 'An admin opens a cash register with an opening float for each route salesman.'],
      ['Sell', 'The salesman picks a customer and products, then takes full payment or sells on credit. Stock comes from the batches that expire first.'],
      ['Collect and return', 'Later payments reduce what the customer owes, oldest orders first. Returned goods go back to stock or are written off as damaged, and the order total is lowered.'],
      ['Close the day', 'The cash is counted against the expected amount, any variance is recorded, and an admin verifies the register.'],
      ['Review', 'Admins check sales, profit, outstanding credit and digital payments, and export reports to Excel.'],
    ],
  },
  {
    gallery: [
      {
        label: 'Seller panel',
        images: screens('ecommerce', 'E-commerce platform', 'seller', [
          ['seller-01-dashboard', 'Seller dashboard'],
          ['seller-02-dashboard-charts', 'Dashboard charts'],
          ['seller-03-pos-cart', 'POS cart'],
          ['seller-04-pos-payment', 'POS payment'],
          ['seller-05-products', 'Product management'],
        ]),
      },
      {
        label: 'Storefront',
        images: screens('ecommerce', 'E-commerce platform', 'store', [
          ['store-01-products', 'Storefront products'],
          ['store-02-product-detail', 'Storefront product detail'],
        ]),
      },
    ],
    title: 'Multi-Vendor E-Commerce & POS Platform',
    url: 'https://github.com/Ivankali2020/ecommerce_plus',
    stack: ['Laravel 13', 'PHP 8.4', 'Filament 5', 'Livewire 4', 'Tailwind CSS 4', 'Pest'],
    summary:
      'A multi-tenant SaaS platform where Myanmar sellers each run their own online store on a custom domain, with a built-in point-of-sale system and a bilingual English/Myanmar interface.',
    points: [
      'Domain-based multi-tenancy with stancl/tenancy — a branded storefront per seller, data kept separate in a shared database.',
      'Separate Filament admin and seller panels with role-based permissions, staff sub-accounts and subscription-gated access.',
      'Livewire storefront: variants, retail and wholesale pricing, cart and checkout with delivery-zone fees, cash on delivery and payment-slip uploads.',
      'Loyalty points and referrals, gift redemption, reviews, order returns and Excel import/export.',
      'Telegram order notifications, ESC/POS thermal receipts, PDF invoices, Google sign-in and a Sanctum REST API for mobile clients.',
      'Storefront UI rebuilt as a reusable Blade component library with design tokens, covered by Pest tests.',
    ],
  },
  {
    gallery: [
      {
        label: 'Selling',
        ratio: PHONE,
        images: screens('pos', 'Offline POS app', 'sell', [
          ['h_home', 'Home dashboard'],
          ['s_sell', 'New sale'],
          ['s_unit', 'Choose a unit'],
          ['s_cart', 'Cart'],
          ['s_paid', 'Payment'],
          ['s_disc2', 'Discount and delivery'],
          ['s_receipt', 'Receipt'],
          ['o_list', 'Orders'],
          ['r_form', 'New return'],
          ['r_list', 'Returns'],
        ]),
      },
      {
        label: 'Products',
        ratio: PHONE,
        images: screens('pos', 'Offline POS app', 'products', [
          ['list', 'Products'],
          ['filter', 'Product filter'],
          ['detail', 'Product detail'],
          ['b_detail', 'Batches and expiry'],
          ['b_edit', 'Edit batch'],
          ['movement', 'Stock movements'],
          ['price', 'Stock and pricing'],
          ['sheet', 'Add a unit'],
          ['variants', 'Variants'],
          ['variant', 'Add a variant'],
          ['brand', 'Brands'],
        ]),
      },
      {
        label: 'Purchases',
        ratio: PHONE,
        images: screens('pos', 'Offline POS app', 'purchases', [
          ['p_list', 'Purchases'],
          ['p_new', 'New purchase'],
          ['p_line', 'Purchase item'],
          ['p_wait', 'Pending purchase'],
          ['p_done', 'Completed purchase'],
          ['p_pay', 'Supplier payment'],
          ['sup_list', 'Suppliers'],
          ['sup_form', 'Add a supplier'],
        ]),
      },
      {
        label: 'Finance',
        ratio: PHONE,
        images: screens('pos', 'Offline POS app', 'finance', [
          ['h_over', 'Business overview'],
          ['c_page', 'Cash drawer'],
          ['c_move', 'Cash in and out'],
          ['c_count', 'Closing count'],
          ['c_closed', 'Closed cash drawer'],
          ['c_hist', 'Cash drawer history'],
          ['e_list', 'Expenses'],
          ['e_form', 'Add an expense'],
          ['e_chart', 'Expense charts'],
        ]),
      },
      {
        label: 'Settings',
        ratio: PHONE,
        images: screens('pos', 'Offline POS app', 'settings', [
          ['m_more1', 'Menu'],
          ['h_bell', 'Stock alerts'],
          ['s_set1', 'Store settings'],
          ['s_set3', 'Receipt settings'],
          ['s_pays', 'Payment methods'],
          ['s_print', 'Printer setup'],
          ['s_back', 'Backup and restore'],
          ['s_imp', 'Data import'],
          ['s_impsheet', 'CSV import'],
          ['s_upd', 'App update'],
        ]),
      },
    ],
    title: 'Offline Point-of-Sale App',
    url: 'https://github.com/Ivankali2020/offiline-pos',
    // Download button for the newest GitHub release; the names must match the release's APK files.
    release: {
      repo: 'Ivankali2020/offiline-pos',
      main: 'app-arm64-v8a-release.apk',
      older: 'app-armeabi-v7a-release.apk',
    },
    stack: ['Flutter', 'Dart', 'SQLite', 'GetX'],
    summary:
      'A Flutter POS application for managing sales, inventory, purchases, expenses and returns — built to keep working with no internet connection.',
    points: [
      'Local SQLite database so sales are processed without any internet dependency.',
      'Product and inventory management with categories, brands, suppliers, variants and stock tracking.',
      'Full sales workflow: checkout, discounts, payment handling, returns and invoice generation.',
      'Dashboard analytics with sales summaries, charts and daily/monthly reporting.',
      'Barcode scanning, thermal receipt printing and an English/Myanmar multi-store interface.',
    ],
  },
]

export const education = [
  {
    title: 'Web Development Certificate',
    place: 'MMSIT',
    period: '2020 — 2021',
    text: 'The course I took when I decided to change careers — backend and frontend techniques practised on real-life projects.',
    // Shown as a small slider under the text. Files live in public/certificates/.
    certificates: [
      { src: 'certificates/web-development.jpg', alt: 'Certificate of completion — Web Development Course, Sep to Nov 2020' },
      { src: 'certificates/basic-web-design.jpg', alt: 'Certificate of completion — Basic Web Design Course, Jan 2021' },
      { src: 'certificates/special-web-design.jpg', alt: 'Certificate of completion — Special Web Design Course, Dec 2021 to Feb 2022' },
    ],
  },
  {
    title: 'B.A. (English)',
    place: 'Loikaw University',
    period: '2016 — 2019',
    text: 'Majored in English literature, specialising in professional writing, critical analysis and structural editing.',
  },
  {
    title: 'Diploma in Teacher Education',
    place: 'Taunggyi Education College',
    period: '2016 — 2018',
    text: 'First steps in computer programming, alongside presentation, communication and group-work skills.',
  },
]
