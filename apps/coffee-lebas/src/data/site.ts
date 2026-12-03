/** Brand-level content: navigation, contact details, commerce rules, footer. */

export const brand = {
  nameFa: 'کافه لباس',
  nameEn: 'Coffee Lebas',
  wordmark: 'COFFEE LEBAS',
  tagline: 'استایل تو، امضای توست',
  description:
    'کافه لباس، کالکشنی منتخب از پوشاک زنانه با پارچه‌های باکیفیت و برش‌های مینیمال؛ برای زنانی که استایل خود را امضای شخصی می‌دانند.',
  since: '۱۳۹۶',
  siteUrl: 'https://coffeelebas.ir',
};

export const announcement = [
  'ارسال رایگان برای خرید بالای ۴٫۰۰۰٫۰۰۰ تومان',
  '۱۰٪ تخفیف اولین خرید با کد COFFEE10',
  'ارسال امن و بسته‌بندی هدیه در تمام سفارش‌ها',
];

export const mainNav = [
  { label: 'صفحه اصلی', to: '/' },
  { label: 'فروشگاه', to: '/shop' },
  { label: 'جدیدترین‌ها', to: '/shop?sort=newest' },
  { label: 'لباس زنانه', to: '/shop?category=manto' },
  { label: 'تخفیف‌ها', to: '/shop?sale=1' },
  { label: 'درباره ما', to: '/about' },
  { label: 'تماس با ما', to: '/contact' },
];

export const contact = {
  phone: '۰۲۱-۹۱۰۰۱۲۳۴',
  phoneHref: 'tel:+982191001234',
  mobile: '۰۹۱۲ ۳۴۵ ۶۷۸۹',
  mobileHref: 'tel:+989123456789',
  email: 'hello@coffeelebas.ir',
  address: 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۲۴، طبقه دوم',
  hours: 'شنبه تا پنجشنبه، ۱۰:۰۰ تا ۱۹:۰۰',
  postalCode: '۱۴۳۴۸۵۳۶۷۸',
};

export const socials = [
  { label: 'اینستاگرام', handle: '@coffee.lebas', href: 'https://instagram.com/' },
  { label: 'تلگرام', handle: '@coffeelebas', href: 'https://telegram.org/' },
  { label: 'واتساپ', handle: '۰۹۱۲ ۳۴۵ ۶۷۸۹', href: 'https://wa.me/989123456789' },
  { label: 'پینترست', handle: 'coffeelebas', href: 'https://pinterest.com/' },
];

/** Commerce rules — mirrored by the cart and checkout summaries. */
export const commerce = {
  currency: 'تومان',
  freeShippingThreshold: 4_000_000,
  shippingCost: 65_000,
  codFee: 35_000,
  returnWindowDays: 7,
};

export const shippingMethods = [
  {
    title: 'ارسال عادی تهران',
    time: '۱ تا ۲ روز کاری',
    cost: '۶۵٫۰۰۰ تومان — رایگان بالای ۴ میلیون تومان',
  },
  {
    title: 'ارسال سریع تهران',
    time: 'همان روز (سفارش تا ساعت ۱۲)',
    cost: '۱۲۰٫۰۰۰ تومان',
  },
  {
    title: 'ارسال به شهرستان',
    time: '۲ تا ۴ روز کاری',
    cost: '۸۵٫۰۰۰ تومان — رایگان بالای ۴ میلیون تومان',
  },
  {
    title: 'پرداخت در محل',
    time: 'فقط تهران و کرج',
    cost: 'هزینه ارسال + ۳۵٫۰۰۰ تومان',
  },
];

export const footerColumns = [
  {
    title: 'فروشگاه',
    links: [
      { label: 'همه محصولات', to: '/shop' },
      { label: 'جدیدترین‌ها', to: '/shop?sort=newest' },
      { label: 'پرفروش‌ترین‌ها', to: '/shop?sort=bestselling' },
      { label: 'تخفیف‌ها', to: '/shop?sale=1' },
      { label: 'علاقه‌مندی‌های من', to: '/favorites' },
    ],
  },
  {
    title: 'راهنمای خرید',
    links: [
      { label: 'راهنمای سایزبندی', to: '/size-guide' },
      { label: 'روش‌های ارسال', to: '/shipping' },
      { label: 'پیگیری سفارش', to: '/track-order' },
      { label: 'قوانین و مقررات', to: '/terms' },
      { label: 'سوالات متداول', to: '/terms#faq' },
    ],
  },
  {
    title: 'کافه لباس',
    links: [
      { label: 'درباره ما', to: '/about' },
      { label: 'تماس با ما', to: '/contact' },
      { label: 'حساب کاربری', to: '/account' },
      { label: 'سبد خرید', to: '/cart' },
    ],
  },
];

/**
 * Trust badges are placeholders: drop the real e-namad / samandehi artwork into
 * /wp-content/uploads/2026/11/ and set `src` to its file name. A badge may carry
 * an absolute `src` when the artwork is already uploaded to the site.
 */
export const trustBadges: { label: string; file: string; src?: string }[] = [
  {
    label: 'نماد اعتماد الکترونیکی',
    file: 'trust-enamad.png',
    src: 'https://coffeelebas.ir/wp-content/uploads/2026/12/enad1stsr.png',
  },
  { label: 'ساماندهی', file: 'trust-samandehi.png' },
  { label: 'پرداخت امن', file: 'trust-secure-payment.png' },
];
