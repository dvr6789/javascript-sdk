# فاز ۴ — برنامه یکپارچه‌سازی ووکامرس

## ۱. نگاشت داده‌ها

| در پروژه React | در ووکامرس |
| --- | --- |
| `Product` | محصول متغیر (`variable`) |
| `Product.regularPrice` | `_regular_price` |
| `Product.salePrice` | `_sale_price` |
| `Product.sku` | `_sku` |
| `Product.category` | ترم `product_cat` |
| `Product.extraCategories` | چند ترم `product_cat` روی همان محصول |
| `ColorAttribute` | ویژگی سراسری `pa_color` (+ term meta اختیاری `color_hex`) |
| `SizeAttribute` | `pa_size` |
| `Variation.stock` | موجودی تنوع (`manage_stock`) |
| `ProductImage.file` | تصویر شاخص + گالری (attachment) |
| `fabric` / `care` | ویژگی‌های `pa_fabric` و `pa_care` (اختیاری، در آکاردئون نمایش داده می‌شوند) |
| `bestsellerRank` | مرتب‌سازی با `total_sales` (ووکامرس خودش این متا را نگه می‌دارد) |
| `featured` | ترم `product_visibility: featured` |
| `crossSells` | Cross-sells ووکامرس (محصولات مشابه با `wc_get_related_products`) |
| `publishedAt` | تاریخ انتشار محصول |
| `CartLine` | آیتم سبد ووکامرس (`WC()->cart`) |
| `favorites` | کوکی `cl_wishlist` (قابل تعویض با افزونه) |

هیچ محصول نمایشی در قالب hard-code نشده است. هر بخش صفحه اصلی از `wc_get_products()` و
`get_terms('product_cat')` می‌آید و اگر فروشگاه خالی باشد، آن بخش اصلاً رندر نمی‌شود.

---

## ۲. ویژگی‌ها (Attributes)

باید به‌صورت **ویژگی سراسری** ساخته شوند تا تنوع‌ها و فیلترها کار کنند:

| نام | Slug | نوع | برای تنوع | نمونه ترم‌ها |
| --- | --- | --- | --- | --- |
| رنگ | `pa_color` | select | ✅ | `black`, `cream`, `rose`, `olive`, `sky`, `navy`, `beige`, … |
| سایز | `pa_size` | select | ✅ | `xs`, `s`, `m`, `l`, `xl`, `xxl` |
| پارچه | `pa_fabric` | text | ❌ | — (فقط نمایش در آکاردئون) |
| شرایط نگهداری | `pa_care` | text | ❌ | — |

رنگ سواچ: در `محصولات → ویژگی‌ها → رنگ → ویرایش ترم` می‌توانید متای `color_hex` را ثبت کنید؛
اگر نباشد، تابع `cl_color_hex()` از یک نقشه داخلی استفاده می‌کند (مشکی، کرم، صورتی چرک، …).

---

## ۳. فیلترها و مرتب‌سازی

پنل فیلتر یک **فرم GET واقعی** است (`template-parts/woo/filters.php`)، پس بدون جاوااسکریپت هم کار می‌کند و آدرس نتیجه قابل اشتراک است.

| کنترل | پارامتر URL | پردازش |
| --- | --- | --- |
| دسته‌بندی (چک‌باکس) | `product_cat[]=manto` | `tax_query` روی `product_cat` |
| رنگ | `pa_color[]=black` | `tax_query` روی `pa_color` |
| سایز | `pa_size[]=l` | `tax_query` روی `pa_size` |
| بازه قیمت | `min_price`, `max_price` | `meta_query` روی `_price` |
| فقط تخفیف‌دار | `on_sale=1` | `post__in` از `wc_get_product_ids_on_sale()` |
| جستجو | `s` + `post_type=product` | جستجوی وردپرس |
| مرتب‌سازی | `orderby` | `date` · `popularity` | `price` | `price-desc` | `discount` | `featured` |

مرتب‌سازی «بیشترین تخفیف» با فیلتر `posts_clauses` و اختلاف `_regular_price` و `_price` انجام می‌شود؛ «منتخب» با `tax_query` روی `product_visibility: featured`.

> اگر روزی افزونه‌ای مثل **WOOF** یا **FacetWP** نصب شود، می‌توانید `p-filters.php` را حذف و ویجت آن افزونه را در `.shop-sidebar` بگذارید؛ CSS فیلترها آماده است.

---

## ۴. محصول و تنوع

- گالری: تصویر شاخص + گالری؛ تعویض تصویر اصلی با `product.js` (بدون flexslider، بدون کتابخانه).
- فرم تنوع: **فرم خود ووکامرس** (`woocommerce_template_single_add_to_cart()`)، پس قیمت، موجودی، مالیات و اعتبارسنجی دقیقاً همان رفتار ووکامرس است. جاوااسکریپت فقط `<select>`ها را به دکمه/سواچ تبدیل می‌کند و مقدار را در همان `select` می‌نویسد؛ `select` منبع حقیقت می‌ماند.
- گزینه‌های ناموجود (ترکیب رنگ/سایز بدون موجودی) با `option.disabled` که ووکامرس خودش علامت می‌زند، به شکل غیرفعال و خط‌خورده نمایش داده می‌شوند.
- موجودی کم: ووکامرس پیام «تنها N عدد باقی مانده» را از `woocommerce_get_availability` می‌دهد؛ استایل آن در `08-wordpress.css` آماده است.
- قیمت: `cl_price()` با ارقام فارسی و جداکننده «٫» — بدون دست‌زدن به `wc_price` تا محاسبات مالی دست‌نخورده بماند.

---

## ۴. سبد خرید

- سبد واقعی ووکامرس (`WC()->cart`) — بدون localStorage.
- دراور سبد در فوتر همه صفحات رندر می‌شود و با `woocommerce_add_to_cart_fragments` بعد از هر افزودن/حذف به‌روز می‌شود.
- نوار پیشرفت ارسال رایگان بر اساس `cl_free_shipping_threshold()` (پیش‌فرض ۴٬۰۰۰٬۰۰۰ تومان، فیلتر `cl_free_shipping_threshold`).
- صفحه سبد/تسویه: شورت‌کدهای استاندارد ووکامرس در برگه‌ها؛ استایل در `08-wordpress.css` به زبان طراحی ترجمه شده (جدول، دکمه‌ها، فیلدها).
- برای «پرداخت در محل» و هزینه ارسال ۶۵٬۰۰۰ تومان از تنظیمات خود ووکامرس استفاده کنید.

## ۵. علاقه‌مندی (Wishlist)

بدون افزونه: `inc/wishlist.php` + کوکی `cl_wishlist` (۱۸۰ روز) + `admin-ajax`.
برگه «علاقه‌مندی‌ها» با الگوی `page-templates/wishlist.php` محصولات را از شناسه‌ها می‌خواند.
اگر افزونه حرفه‌ای‌تری خواستید، `require_once CL_DIR . '/inc/wishlist.php';` را از `functions.php` بردارید و شورت‌کد افزونه را در همان برگه بگذارید.

## ۷. جستجو

- اورلی جستجو (`demo.php`) یک فرم واقعی به `/?s=…&post_type=product` می‌فرستد.
- ووکامرس جستجوی تک‌نتیجه را به صفحه محصول ریدایرکت می‌کند (رفتار پیش‌فرض ووکامرس).
- نتایج چندگانه با همان چیدمان فروشگاه و همان فیلترها رندر می‌شوند.

## ۶. آنچه به یک فروشگاه زنده نیاز دارد

| مورد | وضعیت در این تحویل |
| --- | --- |
| درگاه پرداخت | متصل نیست. با افزونه درگاه ایرانی (زرین‌پال، آیدی‌پی، …) در ووکامرس اضافه می‌شود؛ هیچ کد پرداختی در قالب نیست |
| ارسال و مالیات | از تنظیمات ووکامرس |
| کوپن `COFFEE10` | در ووکامرس → بازاریابی → کوپن‌ها بسازید (۱۰٪) |
| ایمیل خبرنامه | آپشن `cl_newsletter_subscribers`؛ هوک `cl_newsletter_signup` برای اتصال به Mailchimp/Brevo |
| پیگیری سفارش | صفحه «حساب من» ووکامرس |
| فرم تماس | پیشنهاد: افزونه Contact Form 7 یا فرم بومی وردپرس |
