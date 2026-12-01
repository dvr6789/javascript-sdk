# فاز ۱ — ممیزی کامل پروژه فعلی

مبنا: کد موجود در `apps/coffee-lebas` (نسخه React/Vite) — ۳۹ فایل `.ts/.tsx`، ۵٬۷۲۷ خط TypeScript و ۴٬۸۸۱ خط CSS.

---

## ۱. فریم‌ورک و معماری

| مورد | مقدار |
| --- | --- |
| فریم‌ورک | React 19 + TypeScript 5.9 |
| ابزار بیلد | Vite 8 (`@vitejs/plugin-react`) |
| مسیریابی | `react-router-dom` v7 (BrowserRouter، مسیرهای SPA) |
| مدیریت وضعیت | React Context + `useReducer`-less state در `lib/store.tsx` + `localStorage` |
| استایل | CSS ساده و ماژولار per-component (بدون Tailwind/CSS-in-JS)، توکن‌ها با CSS Variables |
| فونت | `@fontsource-variable/vazirmatn` (woff2 variable، سه subset) |
| زبان/جهت | فارسی، `dir="rtl"` (در `index.html`) |
| بک‌اند | ندارد. تمام داده‌ها در `src/data/*.ts` استاتیک هستند |
| ذخیره‌سازی | `localStorage` برای سبد خرید و علاقه‌مندی‌ها |
| ساختار | SPA با React Router، یک `Layout` مشترک، ۱۶ مسیر |

نکته مهم: پروژه فعلی **بک‌اند ندارد**. محصولات، قیمت‌ها، موجودی و تخفیف‌ها همه در
`src/data/products.ts` هاردکد شده‌اند و سبد خرید فقط در مرورگر می‌ماند.

---

## ۲. مسیرها و صفحات

| مسیر | فایل | نقش |
| --- | --- | --- |
| `/` | `pages/Home.tsx` | صفحه اصلی: هیرو، دسته‌بندی، پرفروش، کالکشن جدید، بنر تخفیف، منتخب، درباره، خبرنامه |
| `/shop` | `pages/Shop.tsx` | آرشیو محصولات با فیلتر/جستجو/مرتب‌سازی در URL |
| `/product/:slug` | `pages/ProductPage.tsx` | صفحه محصول متغیر: گالری، رنگ، سایز، تعداد، آکاردئون‌ها، مشابه‌ها |
| `/cart` | `pages/CartPage.tsx` | سبد کامل + پیشرفت ارسال رایگان |
| `/checkout` | `pages/CheckoutPage.tsx` | فرم تسویه (شبیه‌سازی؛ درگاه پرداخت متصل نیست) |
| `/favorites` | `pages/Favorites.tsx` | علاقه‌مندی‌ها از localStorage |
| `/account` | `pages/Account.tsx` | ورود/ثبت‌نام شبیه‌سازی‌شده (بدون بک‌اند) |
| `/about` | `pages/About.tsx` | داستان برند |
| `/contact` | `pages/Contact.tsx` | فرم تماس (بدون ارسال واقعی) |
| `/terms` | `pages/Terms.tsx` | قوانین + FAQ |
| `/size-guide` | `pages/SizeGuidePage.tsx` | جدول سایز |
| `/shipping` | `pages/Shipping.tsx` | روش‌های ارسال |
| `/track-order` | `pages/TrackOrder.tsx` | پیگیری سفارش (نمایشی) |
| `/woocommerce-export` | `pages/WooExport.tsx` | ابزار تولید CSV محصولات برای ووکامرس |
| `*` | `pages/NotFound.tsx` | ۴۰۴ |

نگاشت به وردپرس:

| مسیر فعلی | معادل وردپرس |
| --- | --- |
| `/` | `front-page.php` |
| `/shop` | آرشیو `product` (فایل `woocommerce.php`) |
| `/product/:slug` | `single-product` |
| `/cart`, `/checkout`, `/account` | برگه‌های ووکامرس (`page.php`) |
| `/favorites` | برگه با الگوی «علاقه‌مندی‌ها» |
| `/about`, `/contact`, `/terms`, `/shipping`, `/size-guide`, `/track-order` | برگه‌های معمولی (`page.php`) |
| `/woocommerce-export` | حذف می‌شود (کار ابزار توسعه بود؛ وارد کردن CSV در ووکامرس جایش را می‌گیرد) |

---

## ۲. کامپوننت‌های قابل استفاده مجدد

| کامپوننت | نقش | معادل در قالب |
| --- | --- | --- |
| `layout/Layout` | اسکلت صفحه | `header.php` + `footer.php` |
| `layout/AnnouncementBar` | نوار پیام بالای سایت | `template-parts/header/announcement.php` |
| `components/layout/Header` | هدر چسبان + اکشن‌ها | `template-parts/header/site-header.php` |
| `components/layout/MobileMenu` | کشوی منوی موبایل | `template-parts/header/mobile-menu.php` |
| `components/layout/SearchOverlay` | اورلی جستجو | `template-parts/header/search-overlay.php` |
| `components/layout/Footer` | فوتر ۴ ستونی | `template-parts/footer/site-footer.php` |
| `components/layout/NewsletterForm` | فرم خبرنامه + اعتبارسنجی | `inc/newsletter.php` + `cl_newsletter_form()` |
| `components/home/Hero` | هیرو اسکرول‌محور | `template-parts/hero/hero.php` + `assets/js/hero-scrub.js` |
| `components/home/CategoryShowcase` | گرید دسته‌بندی‌ها | `template-parts/home/categories.php` |
| `components/home/HomeSections` | کالکشن جدید، بنر تخفیف، درباره، خبرنامه | `template-parts/home/*.php` |
| `components/product/ProductCard` + `ProductGrid` | کارت و شبکه محصول | `cl_product_card()` / `cl_product_grid()` در `inc/template-functions.php` |
| `components/product/SizeGuide` | مودال جدول سایز | بخش آکاردیون صفحه محصول (محتوای برگه راهنمای سایز) |
| `components/cart/CartDrawer` | کشوی سبد خرید | `template-parts/cart/drawer.php` + fragments ووکامرس |
| `components/layout/Header` / `AnnouncementBar` / `MobileMenu` / `Footer` | چهارچوب سایت | `template-parts/header/*` و `template-parts/footer/*` |
| `components/ui/SmartImage` | تصویر با نسبت ثابت + فالبک | `cl_media_frame()` (با `srcset` خود وردپرس) |
| `components/ui/Reveal` | ظاهر شدن هنگام اسکرول | کلاس `.reveal` + `IntersectionObserver` در `site.js` |
| `components/ui/SectionHeading`, `Breadcrumbs` | تیتر بخش و مسیر | `cl_section_heading()`، `cl_breadcrumbs()` |
| `components/ui/Icon` | ۲۲ آیکون SVG درون‌خطی | `inc/icons.php` (`cl_icon()`) — همان pathها |

---

## ۳. توکن‌های طراحی (طراحی تأییدشده — تغییر نکرده)

فایل: `assets/css/01-tokens.css` (کپی مستقیم از `src/styles/tokens.css`)

| گروه | مقادیر |
| --- | --- |
| پالت | `--cream #f7f1eb` · `--cream-deep #efe6dc` · `--white #ffffff` · `--rose #d8a9a8` · `--rose-soft #ecd3d2` · `--rose-deep #c08e8d` · `--taupe #9b8278` · `--taupe-soft #c9b6ad` · `--onyx #252323` · `--onyx-soft #4a4340` |
| متن | `--ink` · `--ink-muted #6f625c` · `--ink-subtle` |
| خطوط | `--line`, `--line-strong`, `--line-ink` (همه شفافیت‌دار) |
| فونت | `Vazirmatn Variable` (وزن ۱۰۰–۹۰۰، variable woff2) + `Georgia` برای لاتین تزئینی |
| تیترها | `--fs-display clamp(2.5rem,6vw,5rem)` … `--fs-xxs .68rem` |
| فاصله | `--gutter` clamp(1.15rem,4vw,4.5rem) · `--section-y` clamp(3.4rem,7vw,7rem) |
| حرکت | `--ease-out`, `--ease-in-out`, `--dur .45s` |
| چارچوب | `--header-h 74px` (۶۲px در موبایل) · `--radius-sm 2px` · `--radius-md 4px` · z-index های ۶۰/۸۰/۹۰/۱۰۰ |

فایل‌های CSS (۴٬۸۸۱ خط، همه در قالب حفظ شده‌اند):

| فایل مبدأ | خط | فایل مقصد در قالب |
| --- | --- | --- |
| `styles/tokens.css` | 81 | `01-tokens.css` |
| `styles/base.css` | 487 | `02-base.css` |
| `Header` + `MobileMenu` + `SearchOverlay` + `Footer` + `Newsletter` | 896 | `03-layout.css` |
| `Hero` + `CategoryShowcase` + `HomeSections` + `ProductCard` + `SectionHeading` + `SmartImage` | 986 | `04-home.css` |
| `Shop` + `Breadcrumbs` + `ProductPage` + `SizeGuide` | 1,216 | `05-shop.css` |
| `CartDrawer` + `CartPage` + `CheckoutPage` | 663 | `06-cart.css` |
| `styles/pages.css` + `ContentPages.css` | 557 | `07-content.css` |
| — | — | `08-wordpress.css` (جدید: فقط برای مارک‌آپ ووکامرس) |

**برک‌پوینت‌ها:** ۱۱۸۰ · ۱۱۰۰ · ۱۰۰۰ · ۹۶۰ · ۹۰۰ · 860 · 820 · 600 + 720 + 480 — پرتکرارترین‌ها `720px` (۷ بار)، `900px` (۵)، `820px` (۳). بدون تغییر منتقل شده‌اند.

---

## ۵. دارایی‌ها

| گروه | جزئیات |
| --- | --- |
| ویدیو | `hero-scrub.mp4` (۸.۰ MB، ۱۶۰۰×۹۰۸، H.264 با کی‌فریم هر ۶ فریم) · `hero-scrub-mobile.mp4` (۳.۱ مگابایت، ۹۶۰×۵۴۴) · `hero-poster.jpg` (۱۲۹ کیلوبایت) |
| فونت | Vazirmatn Variable — سه سابست `arabic` / `latin` / `latin-ext` (woff2) |
| آیکون‌ها | ۲۲ آیکون inline SVG در `components/ui/Icon.tsx` (بدون کتابخانه) |
| تصاویر محصول/دسته | ۴۸ + ۱۲ فایل `.jpg` که از `https://coffeelebas.ir/wp-content/uploads/2026/11/` خوانده می‌شوند (هنوز آپلود نشده‌اند) |
| تصاویر ادیتوریال | `collection-new.jpg` · `banner-sale.jpg` · `about-coffee-lebas.jpg` · `hero-main.jpg` |
| نمادها | `trust-enamad.png` · `trust-samandehi.png` · `trust-secure-payment.png` |
| جایگزین‌های موقت | عکس‌های Unsplash (فقط تا آپلود فایل برند) — در قالب وردپرس حذف شده‌اند |

فهرست کامل با ابعاد و محل آپلود: `ASSET-MANIFEST.csv`.

---

## ۳. تعامل‌ها و انیمیشن‌ها

| تعامل | پیاده‌سازی فعلی | پیاده‌سازی در قالب |
| --- | --- | --- |
| اسکراب ویدیوی هیرو با اسکرول | `requestAnimationFrame` + easing نمایی، ۳۴۰vh runway، stage چسبیده | `assets/js/hero-scrub.js` — همان الگوریتم، بدون `play()` |
| نوار اعلان | متن‌های ثابت | `cl_announcement()` + فیلتر |
| هدر شیشه‌ای | کلاس `is-scrolled` هنگام اسکرول | `site.js` |
| منوی موبایل | drawer + قفل اسکرول + Escape | `site.js` (`makeOverlay`) |
| اورلی جستجو | drawer + فوکوس خودکار | `site.js` |
| دراور سبد خرید | باز شدن بعد از افزودن | `site.js` + WooCommerce fragments |
| ظاهر شدن بخش‌ها | `IntersectionObserver` با `--reveal-delay` | `site.js` |
| قلب علاقه‌مندی | state در React + localStorage | AJAX + کوکی (`inc/wishlist.php`) |
| فیلترهای فروشگاه | state در URL | فرم GET واقعی (بدون JS هم کار می‌کند) |
| اسلایدر قیمت | `input[type=range]` | همان، با برچسب فارسی و ارسال خودکار |
| تب‌های تصویر محصول | state | `product.js` (تعویض `src`/`srcset`) |
| انتخاب رنگ/سایز | دکمه‌های React | تبدیل `<select>` ووکامرس به دکمه/سواچ (`product.js`) |
| شمارنده تعداد | دکمه‌های React | دکمه‌های `+/-` روی `input.qty` (`site.js`) |
| راهنمای سایزبندی | پنل modal | آکاردئون `<details>` (بومی، بدون JS) |
| اعتبارسنجی خبرنامه | state | AJAX + پیام خطا/موفقیت (`inc/newsletter.php`) |
| نوار خرید چسبیده موبایل | دکمه در React | `product.js` (اسکرول به فرم) |

---

## ۴. لایه داده

| فایل | محتوا | نگاشت ووکامرس |
| --- | --- | --- |
| `types.ts` | `Category`, `Product`, `ColorAttribute`, `SizeAttribute`, `Variation`, `ProductImage`, `CartLine` | `product_cat`, `product` (variable), `pa_color`, `pa_size`, variation, attachment |
| `data/products.ts` | ۱۶ محصول، ۱۲ دسته، ماتریس تنوع ساخته‌شده با `buildVariations()` | محصول متغیر + تنوع‌ها |
| `data/categories.ts` | ۱۲ دسته با تصویر و توضیح | `product_cat` + term meta `thumbnail_id` |
| `data/site.ts` | برند، ناوبری، تماس، شبکه‌های اجتماعی، قواعد فروش (آستانه ارسال رایگان ۴ میلیون، هزینه ارسال ۶۵ هزار، هزینه پرداخت در محل ۳۵ هزار، ۷ روز بازگشت)، ستون‌های فوتر، نمادهای اعتماد | Customizer + منوهای وردپرس + تنظیمات ووکامرس |
| `lib/catalog.ts` | `filterProducts`, `priceBounds`, `catalogueColors`, `sizesForColor`, `findVariation`, `relatedFor`, `discountPercent` | کوئری ووکامرس (`pre_get_posts` در `inc/woocommerce.php`) |
| `lib/format.ts` | ارقام فارسی، `formatPrice` (Intl fa-IR با جداکننده «٫») | `cl_fa_digits()` و `cl_price()` |
| `lib/image.ts` | `WP_UPLOAD_BASE = https://coffeelebas.ir/wp-content/uploads/2026/11/` | `wp_get_attachment_image()` + `cl_media_frame()` |
| `lib/store.tsx` | سبد خرید و علاقه‌مندی با `localStorage`، محاسبه جمع/ارسال/باقی‌مانده تا ارسال رایگان | `WC()->cart` + کوکی علاقه‌مندی |

قواعد تجاری که باید در ووکامرس تنظیم شوند: واحد پول تومان، آستانه ارسال رایگان ۴٬۰۰۰٬۰۰۰ تومان، هزینه ارسال ۶۵٬۰۰۰ تومان، هزینه پرداخت در محل ۳۵٬۰۰۰ تومان، مهلت بازگشت ۷ روز.

---

## ۵. وابستگی‌ها و سرویس‌های خارجی

| وابستگی | نقش | در قالب وردپرس |
| --- | --- | --- |
| `react`, `react-dom` | رندر UI | حذف — PHP |
| `react-router-dom` | مسیریابی | سلسله‌مراتب قالب وردپرس |
| `@fontsource-variable/vazirmatn` | فونت | فایل‌های woff2 + `00-fonts.css` |
| `vite`, `typescript`, `@vitejs/plugin-react` | ابزار ساخت | حذف — قالب بدون build |
| `images.unsplash.com` | عکس جایگزین موقت | حذف (فقط `placeholder.svg` محلی) |

**سرویس‌های خارجی:** هیچ. اسکرول‌ها فقط به `images.unsplash.com` (فالبک تصویر) و `https://coffeelebas.ir/wp-content/uploads/...` درخواست می‌زنند. هیچ بک‌اند، API، پایگاه داده یا احراز هویت واقعی در پروژه React وجود ندارد.

### قابلیت‌های Backend

هیچ بک‌اند واقعی نیست. سبد، علاقه‌مندی و حساب کاربری در مرورگر شبیه‌سازی می‌شوند؛ پرداخت فقط UI است (`CheckoutPage` صریحاً می‌گوید «درگاه پرداخت هنوز متصل نشده است»). در قالب وردپرس همه این‌ها با ووکامرس واقعی جایگزین می‌شوند.
