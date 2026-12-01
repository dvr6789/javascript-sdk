# فاز ۶ — معماری قالب `coffee-lebas`

۳۷ فایل PHP (۳٬۷۲۱ خط) · ۹ فایل CSS (۵٬۴۳۷ خط) · ۳ فایل JS (۶۳۵ خط) — بدون build، بدون npm، بدون وابستگی به Base44.

## ۱. درخت فایل‌ها

```
coffee-lebas/
├── style.css                     هدر قالب (فقط اعلان نسخه؛ استایل‌ها جدا هستند)
├── functions.php                 بوت‌استرپ: ثابت‌ها + require فایل‌های inc/
├── index.php                     فالبک وردپرس (فهرست نوشته‌ها)
├── header.php                    <head> + چهارچوب بالای سایت
├── footer.php                    فوتر + اورلی‌ها + دراور سبد
├── front-page.php                صفحه اصلی (ترکیب تأییدشده)
├── page.php                      برگه‌های محتوایی + برگه‌های ووکامرس
├── single.php                    نوشته تکی
├── archive.php                   آرشیو عمومی
├── search.php                    جستجو (جستجوی محصول → آرشیو فروشگاه)
├── 404.php
├── woocommerce.php               دیسپچر: محصول تکی یا آرشیو فروشگاه
├── style.css                     هدر قالب (CSS واقعی در assets/css)
│
├── inc/
│   ├── setup.php                 theme supports، منوها، سایز تصاویر، RTL
│   ├── enqueue.php               ترتیب بارگذاری CSS/JS + preload پوستر هیرو
│   ├── icons.php                 ۲۲ آیکون SVG (همان pathهای پروژه React)
│   ├── template-functions.php    کلاس‌های پایه: قیمت، کارت محصول، بردکرامب، فیلترها
│   ├── woocommerce.php           کوئری فروشگاه، فیلترها، مرتب‌سازی، fragments سبد
│   ├── wishlist.php              علاقه‌مندی با کوکی + AJAX (بدون افزونه)
│   ├── newsletter.php            ثبت ایمیل در آپشن + هوک برای Mailchimp
│   └── customizer.php            متن هیرو، تصاویر بخش‌ها، تماس، شبکه‌های اجتماعی
│
├── template-parts/
│   ├── header/    announcement · site-header · mobile-menu · search-overlay
│   ├── hero/      hero.php
│   ├── home/      categories · product-section · new-collection · sale-banner · about · newsletter
│   ├── footer/    site-footer.php
│   ├── cart/      drawer.php
│   └── woo/       archive-product · filters · single-product
│
├── page-templates/
│   └── wishlist.php              الگوی برگه «علاقه‌مندی‌ها»
│
├── woocommerce/
│   └── content-product.php       کارت محصول داخل حلقه ووکامرس
│
└── assets/
    ├── css/   00-fonts · 01-tokens · 02-base · 03-layout · 04-home · 05-shop · 06-cart · 07-content · 08-wordpress
    ├── js/    site.js · hero-scrub.js · product.js
    ├── fonts/ vazirmatn-{arabic,latin,latin-ext}-wght-normal.woff2
    ├── videos/hero-scrub.mp4 · hero-scrub-mobile.mp4 · hero-poster.jpg
    └── images/ placeholder.svg · favicon.svg
```

اندازه: ۳۷ فایل PHP (۳٬۷۲۱ خط) · ۹ فایل CSS (۵٬۴۳۷ خط) · ۳ فایل JS (635 خط) · ۱۲ مگابایت مجموع (عمدتاً ویدیوی هیرو).

---

## ۲. نگاشت به سلسله‌مراتب قالب وردپرس

| درخواست | قالب استفاده‌شده | توضیح |
| --- | --- | --- |
| صفحه نخست | `front-page.php` | اگر «صفحه نخست» در تنظیمات خواندن تعیین شود |
| فروشگاه (`/shop/`) | `woocommerce.php` → `template-parts/woo/archive-product.php` | `woocommerce.php` در ریشهٔ قالب، همیشه توسط لودر ووکامرس ترجیح داده می‌شود |
| دسته محصول | همان مسیر بالا (آرشیو) | تیتر و توضیح از term خوانده می‌شود |
| محصول تکی | `woocommerce.php` → `template-parts/woo/single-product.php` | با `is_singular('product')` |
| حلقه محصول | `woocommerce/content-product.php` | همان کارت مشترک |
| سبد / تسویه / حساب | `page.php` (شورت‌کدهای ووکامرس) | `woocommerce-endpoint` |
| برگه‌های محتوایی | `page.php` | |
| جستجوی محصول | `search.php` → همان آرشیو فروشگاه | |
| برگه علاقه‌مندی | `page-templates/wishlist.php` | |

### قلاب‌های ووکامرس

| قلاب | استفاده |
| --- | --- |
| `loop_shop_columns` / `loop_shop_per_page` | گرید ۴ ستونی، ۱۲ محصول در صفحه |
| `pre_get_posts` (اولویت ۲۰) | فیلتر `product_cat`/`pa_color`/`pa_size`، بازه `_price`، `on_sale`، `featured`، مرتب‌سازی |
| `posts_clauses` | مرتب‌سازی «بیشترین تخفیف» با اختلاف قیمت اصلی و فروش |
| `woocommerce_add_to_cart_fragments` | به‌روزرسانی شمارنده سبد و دراور |
| `woocommerce_sale_flash` | نشان تخفیف با درصد فارسی |
| `woocommerce_output_related_products_args` | ۴ محصول مشابه |
| `woocommerce_product_tabs` | حذف تب‌ها (جایش آکاردئون طراحی) |
| `remove_action` | حذف wrapper، سایدبار، result count و ordering پیش‌فرض |

### بهینه‌سازی و دسترس‌پذیری

- `preload` برای پوستر هیرو، `fetchpriority="high"`، بقیه تصاویر `loading="lazy"` با `srcset`/`sizes` خود وردپرس.
- ویدیو با `preload="metadata"` تا فقط با انتخاب منبع درست، `load()` شود؛ در `prefers-reduced-motion` اصلاً دانلود نمی‌شود.
- فونت‌ها محلی (بدون CDN) با `font-display: swap` و `unicode-range`.
- اسکیپ‌لینک، `aria-*` روی اورلی‌ها، Escape برای بستن، فوکوس برگشتی، `<details>` بومی برای آکاردئون.
- HTML معنایی (`header`, `nav`, `main`, `article`, `footer`)، `title-tag` وردپرس، بردکرامب با `aria-label`.
