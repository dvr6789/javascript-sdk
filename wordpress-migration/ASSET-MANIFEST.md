# فاز ۷ — فهرست دارایی‌ها و مانیفست آپلود

فایل ماشین‌خوان: [`ASSET-MANIFEST.csv`](./ASSET-MANIFEST.csv) — ۷۵ ردیف.

## قاعده نام‌گذاری (مهم)

نام فایل‌ها از پروژه تأییدشده گرفته شده و **تغییر نکرده** است. اگر عکس واقعی برند را با همان
نام جایگزین کنید، هیچ تغییری در کد لازم نیست:

| گروه | الگو | تعداد |
| --- | --- | --- |
| تصاویر محصول | `pro-<product-slug>-0N.jpg` (N = ۱ تا ۳) | ۴۸ |
| تصاویر دسته | `category-<category-slug>.jpg` | ۱۲ |
| ادیتوریال | `collection-new.jpg` · `banner-sale.jpg` · `about-coffee-lebas.jpg` | ۳ |
| هیرو (قدیمی) | `hero-main.jpg` | ۱ (اختیاری) |
| نمادها | `trust-enamad.png` · `trust-samandehi.png` · `trust-secure-payment.png` | ۳ |

## ابعاد پیشنهادی

| نوع | نسبت | ابعاد | محل |
| --- | --- | --- | --- |
| تصویر محصول (شاخص و گالری) | ۳:۴ | ۱۲۰۰×۱۶۰۰ | کتابخانه رسانه — `uploads/2026/11/` — متصل به محصول |
| تصویر دسته | ۴:۵ | ۱۲۰۰×۱۵۰۰ | کتابخانه رسانه — تصویر دسته ووکامرس |
| کالکشن جدید / درباره ما | ۴:۵ | ۱۲۰۰×۱۵۰۰ | کتابخانه رسانه — سفارشی‌ساز |
| بنر تخفیف | ۱۶:۹ | ۱۸۰۰×۱۰۰۰ | کتابخانه رسانه — سفارشی‌ساز |
| نماد اعتماد | مربع | ۲۴۰×۲۴۰ PNG شفاف | کتابخانه رسانه — سفارشی‌ساز |
| ویدیو دسکتاپ | ۱۶۰۰×۹۰۸ | H.264 + faststart | `themes/coffee-lebas/assets/videos/` |
| ویدیو موبایل | ۹۶۰×۵۴۴ | H.264 + faststart | همان پوشه |
| پوستر | ۱۶۰۰×۹۰۸ | JPG ~۱۲۰KB | همان پوشه |

## نکته درباره ویدیو هیرو

برای اسکراب نرم، ویدیو باید **کی‌فریم متراکم** داشته باشد (حدود هر ۶ فریم = ۰.۲۵ ثانیه).
ویدیوهای موجود همین‌گونه ساخته شده‌اند؛ اگر آن‌ها را بازتولید کردید، دستور پیشنهادی:

```bash
ffmpeg -i source.mp4 -vf "scale=1600:-2" -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -g 6 -keyint_min 6 -sc_threshold 0 -crf 24 -movflags +faststart -an hero-scrub.mp4
```

بدون `-g 6` اسکراب پرش‌دار می‌شود؛ این تنها تنظیم حساس است.

## جایگزین موقت

در نسخه React، هر تصویر یک عکس Unsplash به‌عنوان فالبک داشت. در قالب وردپرس این وابستگی
حذف شده و تا آپلود فایل واقعی، `assets/images/placeholder.svg` (طرح محلی با هویت برند)
نمایش داده می‌شود — بدون هیچ درخواست به دامنه بیرونی.

## فهرست کامل

جدول زیر خلاصه است؛ برای فهرست کامل ۷۵ ردیفی (نام فایل، نوع، محل استفاده، ابعاد، محل آپلود)
فایل CSV را باز کنید. ستون‌های CSV:

`filename, asset_type, original_usage, required_dimensions, recommended_upload_location`

### دسته‌بندی‌ها (۱۲)

`category-manto.jpg` · `category-majlesi.jpg` · `category-shomiz.jpg` · `category-shalvar.jpg` ·
`category-baft.jpg` · `category-palto.jpg` · `category-vest.jpg` · `category-kot-shalvar.jpg` ·
`category-set.jpg` · `category-tshirt.jpg` · `category-jaket.jpg` · `category-daman.jpg`

### محصولات (۱۶ محصول × ۳ تصویر)

`manto-linen-summer` · `shomiz-classic` · `shomiz-striped` · `knit-pullover` · `dress-evening` ·
`shalvar-straight` · `manto-coat` · `palto-cashmere` · `set-two-piece` · `kot-minimal` ·
`vest-women` · `tshirt-graphic` · `skirt-long` · `blouse-longsleeve` · `kapshan-puffer` · `jaket-denim`
