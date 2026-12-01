import type {
  ColorAttribute,
  Product,
  ProductImage,
  SizeAttribute,
  Variation,
} from '../types';
import { stockPhoto } from '../lib/image';

/* --------------------------------------------------------------------------
   Shared attribute vocabulary (pa_color / pa_size)
   -------------------------------------------------------------------------- */

export const colors: Record<string, ColorAttribute> = {
  cream: { slug: 'cream', name: 'کرم', hex: '#EDE4D8' },
  black: { slug: 'black', name: 'مشکی', hex: '#252323' },
  white: { slug: 'white', name: 'سفید', hex: '#FAF8F5' },
  olive: { slug: 'olive', name: 'زیتونی', hex: '#6E7159' },
  sky: { slug: 'sky', name: 'آبی روشن', hex: '#A9BECC' },
  rose: { slug: 'rose', name: 'صورتی چرک', hex: '#D8A9A8' },
  khaki: { slug: 'khaki', name: 'خاکی', hex: '#B9A48F' },
  navy: { slug: 'navy', name: 'سرمه‌ای', hex: '#2F3A4C' },
  wine: { slug: 'wine', name: 'شرابی', hex: '#5A2230' },
  green: { slug: 'green', name: 'سبز زیتونی', hex: '#4E5B44' },
  brown: { slug: 'brown', name: 'قهوه‌ای', hex: '#9B8278' },
  grey: { slug: 'grey', name: 'طوسی', hex: '#8A8A8A' },
  camel: { slug: 'camel', name: 'شتری', hex: '#C2A184' },
  cherry: { slug: 'cherry', name: 'جگری', hex: '#7A2A34' },
  beige: { slug: 'beige', name: 'بژ', hex: '#E4D6C3' },
  denim: { slug: 'denim', name: 'آبی نفتی', hex: '#4A5F72' },
};

export const sizes: Record<string, SizeAttribute> = {
  XS: { slug: 'xs', name: 'XS' },
  S: { slug: 's', name: 'S' },
  M: { slug: 'm', name: 'M' },
  L: { slug: 'l', name: 'L' },
  XL: { slug: 'xl', name: 'XL' },
  XXL: { slug: 'xxl', name: 'XXL' },
};

const pick = <T,>(source: Record<string, T>, keys: string[]): T[] =>
  keys.map((key) => source[key]).filter(Boolean);

/** Full variant matrix; `soldOut` lists the "color:size" combinations at zero. */
const buildVariations = (
  sku: string,
  colorList: ColorAttribute[],
  sizeList: SizeAttribute[],
  soldOut: string[] = [],
): Variation[] =>
  colorList.flatMap((color) =>
    sizeList.map((size) => {
      const key = `${color.slug}:${size.slug}`;
      const isSoldOut = soldOut.includes(key);
      const seed = color.slug.length + size.slug.length;
      return {
        sku: `${sku}-${color.slug.toUpperCase()}-${size.name}`,
        color: color.slug,
        size: size.slug,
        stock: isSoldOut ? 0 : 2 + (seed % 5),
      };
    }),
  );

const image = (file: string, alt: string, fallbackId: string): ProductImage => ({
  file,
  alt,
  fallback: stockPhoto(fallbackId),
});

/* --------------------------------------------------------------------------
   Catalogue — 16 products covering all 12 categories
   -------------------------------------------------------------------------- */

const mantoColors = pick(colors, ['cream', 'olive', 'black']);
const coreSizes = pick(sizes, ['S', 'M', 'L', 'XL']);
const fullSizes = pick(sizes, ['XS', 'S', 'M', 'L', 'XL']);

export const products: Product[] = [
  {
    id: 101,
    sku: 'CL-MANTO-01',
    slug: 'manto-linen-summer',
    name: 'مانتو لینن تابستانی',
    category: 'manto',
    regularPrice: 1_680_000,
    salePrice: 1_280_000,
    shortDescription:
      'مانتو لینن با برش راسته و آستین بلند؛ سبک، خنک و مناسب روزهای گرم.',
    description:
      'این مانتو از لینن خالص با بافت طبیعی دوخته شده است تا در گرم‌ترین روزهای سال هم روی تن سبک بماند. برش راسته و جیب‌های پنهان آن، فرمی مینیمال و در همان حال کاربردی می‌سازد. دکمه‌های صدفی و درزهای تمیز، سادگی پارچه را به یک جزئیات لوکس تبدیل می‌کنند.',
    fabric: '۱۰۰٪ لینن اروپایی، آستر نخی',
    care: 'شست‌وشوی دستی با آب سرد، خشک کردن در سایه، اتوی گرم از پشت پارچه',
    details: [
      'برش راسته با فرم آزاد',
      'آستین بلند با مچ دکمه‌دار',
      'دو جیب مخفی در پهلو',
      'طول روی زانو',
    ],
    images: [
      image('pro-manto-linen-01.jpg', 'مانتو لینن تابستانی — نمای جلو', 'photo-1515886657613-9f3515b0c78f'),
      image('pro-manto-linen-02.jpg', 'مانتو لینن تابستانی — جزئیات پارچه', 'photo-1483985988355-763728e1935b'),
      image('pro-manto-linen-03.jpg', 'مانتو لینن تابستانی — نمای پشت', 'photo-1487412720507-e7ab37603c6f'),
    ],
    colors: mantoColors,
    sizes: coreSizes,
    variations: buildVariations('CL-MANTO-01', mantoColors, coreSizes, ['olive:xl']),
    featured: true,
    bestsellerRank: 1,
    publishedAt: '2026-11-18',
    tags: ['لینن', 'تابستانی', 'پرفروش'],
    crossSells: ['shomiz-classic', 'shalvar-straight', 'vest-women'],
  },
  {
    id: 102,
    sku: 'CL-SHOMIZ-01',
    slug: 'shomiz-classic',
    name: 'شومیز کلاسیک',
    category: 'shomiz',
    regularPrice: 890_000,
    shortDescription:
      'شومیز کلاسیک با یقه ایتالیایی و پارچه‌ای که فرم خود را حفظ می‌کند.',
    description:
      'شومیزی که در هر موقعیتی درست به نظر می‌رسد. پارچه ویسکوز با کمی کشسانی، فرم یقه را در طول روز حفظ می‌کند و آستین‌های آن با یک تای ساده تا آرنج جمع می‌شوند. دوخت مینیمال و دکمه‌های هم‌رنگ، آن را برای استایل رسمی و روزمره هم‌زمان مناسب می‌کند.',
    fabric: 'ویسکوز با ۳٪ الاستان، بدون آستر',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، اتوی متوسط',
    details: ['یقه ایتالیایی', 'برش نیمه‌جذب', 'آستین بلند با مچ ساده', 'طول روی باسن'],
    images: [
      image('pro-shomiz-classic-01.jpg', 'شومیز کلاسیک — نمای جلو', 'photo-1595777457583-95e059d581b8'),
      image('pro-shomiz-classic-02.jpg', 'شومیز کلاسیک — جزئیات یقه', 'photo-1591047139829-d91aecb6caea'),
      image('pro-shomiz-classic-03.jpg', 'شومیز کلاسیک — نمای پشت', 'photo-1487222477894-8943e31ef7b2'),
    ],
    colors: pick(colors, ['white', 'sky', 'rose']),
    sizes: fullSizes,
    variations: buildVariations(
      'CL-SHOMIZ-01',
      pick(colors, ['white', 'sky', 'rose']),
      fullSizes,
      ['white:xs', 'rose:xl'],
    ),
    featured: false,
    bestsellerRank: 4,
    publishedAt: '2026-10-22',
    tags: ['کلاسیک', 'اداری'],
    crossSells: ['shalvar-straight', 'skirt-long', 'vest-women'],
  },
  {
    id: 103,
    sku: 'CL-SHALVAR-01',
    slug: 'shalvar-straight',
    name: 'شلوار پارچه‌ای راسته',
    category: 'shalvar',
    regularPrice: 950_000,
    salePrice: 760_000,
    shortDescription:
      'شلوار راسته با کمر کشی پنهان و پارچه‌ای که چین نمی‌خورد.',
    description:
      'شلواری با فرم راسته و کمر بلند که خط کمر را تمیز نگه می‌دارد. پارچه کرپ با کمی وزن، به پا فرم می‌دهد و در طول روز چروک نمی‌شود. جیب‌های اریب و درز مرکزی جلو، ظاهری مرتب و کشیده می‌سازند.',
    fabric: 'کرپ پلی‌استر-ویسکوز، بدون آستر',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، اتوی ملایم از پشت',
    details: ['کمر بلند با کش پنهان', 'برش راسته', 'جیب اریب', 'قد کامل'],
    images: [
      image('pro-shalvar-straight-01.jpg', 'شلوار پارچه‌ای راسته — نمای جلو', 'photo-1551232864-3f0890e580d9'),
      image('pro-shalvar-straight-02.jpg', 'شلوار پارچه‌ای راسته — جزئیات کمر', 'photo-1509631179647-0177331693ae'),
      image('pro-shalvar-straight-03.jpg', 'شلوار پارچه‌ای راسته — نمای کامل', 'photo-1485462537746-965f33f7f6a7'),
    ],
    colors: pick(colors, ['black', 'khaki', 'navy']),
    sizes: pick(sizes, ['XS', 'S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-SHALVAR-01',
      pick(colors, ['black', 'khaki', 'navy']),
      pick(sizes, ['XS', 'S', 'M', 'L', 'XL']),
      ['khaki:l', 'navy:xs'],
    ),
    featured: false,
    bestsellerRank: 3,
    publishedAt: '2026-10-05',
    tags: ['پارچه‌ای', 'روزمره'],
    crossSells: ['shomiz-classic', 'knit-pullover', 'vest-women'],
  },
  {
    id: 104,
    sku: 'CL-DRESS-01',
    slug: 'dress-evening',
    name: 'پیراهن مجلسی',
    category: 'majlesi',
    regularPrice: 3_200_000,
    salePrice: 2_450_000,
    shortDescription:
      'پیراهن مجلسی ساتن با درپینگ نرم و برش نامتقارن در پایین دامن.',
    description:
      'برای شب‌هایی که باید به‌یاد بمانند. ساتن سنگین با درخشش ملایم، درپینگ نرمی روی بدن می‌سازد و برش نامتقارن دامن، حرکت پارچه را در هر قدم نمایان می‌کند. پشت بسته با زیپ مخفی و آستر ساتن، فرم لباس را در تمام شب حفظ می‌کند.',
    fabric: 'ساتن پلی‌استر درجه یک، آستر ساتن',
    care: 'خشک‌شویی توصیه می‌شود، اتوی بخار ملایم',
    details: ['برش نامتقارن دامن', 'زیپ مخفی پشت', 'آستر کامل', 'طول میدی'],
    images: [
      image('pro-dress-evening-01.jpg', 'پیراهن مجلسی — نمای جلو', 'photo-1566174053879-31528523f8ae'),
      image('pro-dress-evening-02.jpg', 'پیراهن مجلسی — جزئیات ساتن', 'photo-1572804013309-59a88b7e92f1'),
      image('pro-dress-evening-03.jpg', 'پیراهن مجلسی — حرکت پارچه', 'photo-1539008835657-9e8e9680c956'),
    ],
    colors: pick(colors, ['black', 'wine', 'green']),
    sizes: pick(sizes, ['S', 'M', 'L']),
    variations: buildVariations(
      'CL-DRESS-01',
      pick(colors, ['black', 'wine', 'green']),
      pick(sizes, ['S', 'M', 'L']),
      ['wine:s'],
    ),
    featured: true,
    bestsellerRank: 5,
    publishedAt: '2026-11-02',
    tags: ['مجلسی', 'ساتن'],
    crossSells: ['vest-women', 'palto-cashmere', 'dress-evening'],
  },
  {
    id: 105,
    sku: 'CL-KOT-01',
    slug: 'kot-minimal',
    name: 'کت زنانه مینیمال',
    category: 'kot-shalvar',
    regularPrice: 2_980_000,
    shortDescription:
      'کت ساختارمند با یقه انگلیسی باریک و دوخت تمیز؛ لایه‌ای برای هر فصل.',
    description:
      'کت زنانه‌ای با شانه‌های ساختارمند و فرم باریک که روی هر استایلی می‌نشیند. پارچه باکیفیت با کمی کشش، آزادی حرکت را حفظ می‌کند و آستر ساتن پوشیدن آن را روی لباس‌های نازک آسان می‌کند. یک کت برای سال‌ها.',
    fabric: 'مخلوط پشم-پلی‌استر، آستر ساتن',
    care: 'خشک‌شویی، نگهداری روی چوب‌لباسی پهن',
    details: ['یقه انگلیسی باریک', 'دو دکمه جلو', 'آستر کامل', 'جیب‌های فیله'],
    images: [
      image('pro-kot-minimal-01.jpg', 'کت زنانه مینیمال — نمای جلو', 'photo-1539109136881-3be0616acf4b'),
      image('pro-kot-minimal-02.jpg', 'کت زنانه مینیمال — جزئیات یقه', 'photo-1490481651871-ab68de25d43d'),
      image('pro-kot-minimal-03.jpg', 'کت زنانه مینیمال — نمای پشت', 'photo-1469334031218-e382a71b716b'),
    ],
    colors: pick(colors, ['black', 'camel', 'grey']),
    sizes: coreSizes,
    variations: buildVariations(
      'CL-KOT-01',
      pick(colors, ['black', 'camel', 'grey']),
      coreSizes,
      ['camel:xl', 'grey:s'],
    ),
    featured: true,
    bestsellerRank: 6,
    publishedAt: '2026-10-28',
    tags: ['کت', 'رسمی'],
    crossSells: ['shomiz-classic', 'shalvar-straight', 'palto-cashmere'],
  },
  {
    id: 106,
    sku: 'CL-BAFT-01',
    slug: 'knit-pullover',
    name: 'پلیور بافت',
    category: 'baft',
    regularPrice: 1_150_000,
    shortDescription:
      'پلیور بافت درشت با یقه گرد و آستین رگلان؛ نرم و بدون خارش.',
    description:
      'بافتی درشت با الیاف نرم که روی پوست حس لطیفی دارد. یقه گرد و آستین رگلان، فرمی راحت و امروزی می‌سازند و بافت ضخیم آن را به یک لایه‌ی گرم برای روزهای خنک تبدیل می‌کند.',
    fabric: '۵۰٪ پشم مرینو، ۵۰٪ اکریلیک',
    care: 'شست‌وشوی دستی با شامپوی ملایم، خشک کردن تخت',
    details: ['بافت درشت', 'یقه گرد', 'آستین رگلان', 'فرم اورسایز ملایم'],
    images: [
      image('pro-knit-pullover-01.jpg', 'پلیور بافت — نمای جلو', 'photo-1572804013309-59a88b7e92f1'),
      image('pro-knit-pullover-02.jpg', 'پلیور بافت — جزئیات بافت', 'photo-1525507119028-ed4c629a60a3'),
      image('pro-knit-pullover-03.jpg', 'پلیور بافت — نمای پشت', 'photo-1496217590455-aa63a8350eea'),
    ],
    colors: pick(colors, ['cream', 'brown', 'grey']),
    sizes: pick(sizes, ['S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-BAFT-01',
      pick(colors, ['cream', 'brown', 'grey']),
      pick(sizes, ['S', 'M', 'L', 'XL']),
      ['cream:s', 'brown:xl'],
    ),
    featured: false,
    bestsellerRank: 2,
    publishedAt: '2026-11-12',
    tags: ['بافت', 'زمستانی'],
    crossSells: ['shalvar-straight', 'manto-coat', 'vest-women'],
  },
  {
    id: 107,
    sku: 'CL-SET-01',
    slug: 'set-two-piece',
    name: 'ست دو تکه زنانه',
    category: 'set',
    extraCategories: ['baft'],
    regularPrice: 2_350_000,
    salePrice: 1_890_000,
    shortDescription:
      'ست دو تکه شامل شومیز و شلوار هم‌رنگ با پارچه‌ای سبک و خوش‌افت.',
    description:
      'یک ست کامل و هماهنگ برای روزهایی که نمی‌خواهید برای هماهنگی استایل وقت بگذارید. پارچه سبک با افت طبیعی، فرم هر دو تکه را حفظ می‌کند و رنگ‌های خنثی آن را به یکی از پرکاربردترین انتخاب‌های کمد تبدیل می‌کند.',
    fabric: 'مخلوط کتان-ویسکوز',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، اتوی ملایم',
    details: ['شومیز آستین بلند', 'شلوار راسته با کمر کشی', 'پارچه سبک تابستانی', 'دوخت تمیز'],
    images: [
      image('pro-set-two-piece-01.jpg', 'ست دو تکه زنانه — نمای کامل', 'photo-1469334031218-e382a71b716b'),
      image('pro-set-two-piece-02.jpg', 'ست دو تکه زنانه — جزئیات پارچه', 'photo-1492707892479-7bc8d5a4ee93'),
      image('pro-set-two-piece-03.jpg', 'ست دو تکه زنانه — نمای کنار', 'photo-1485230895905-ec40ba36b9bc'),
    ],
    colors: pick(colors, ['cream', 'black', 'rose']),
    sizes: pick(sizes, ['S', 'M', 'L']),
    variations: buildVariations(
      'CL-SET-01',
      pick(colors, ['cream', 'black', 'rose']),
      pick(sizes, ['S', 'M', 'L']),
      ['rose:m'],
    ),
    featured: true,
    bestsellerRank: 7,
    publishedAt: '2026-11-20',
    tags: ['ست', 'هماهنگ'],
    crossSells: ['manto-linen-summer', 'shomiz-striped', 'vest-women'],
  },
  {
    id: 108,
    sku: 'CL-MANTO-02',
    slug: 'manto-coat',
    name: 'مانتو کتی',
    category: 'manto',
    regularPrice: 1_650_000,
    shortDescription:
      'مانتو کتی با فرم ساختارمند، یقه برگردان و دو جیب کاربردی.',
    description:
      'ترکیبی از فرم مانتو و ساختار کت. پارچه با کمی ضخامت، فرم شانه‌ها را نگه می‌دارد و یقه برگردان، ظاهری رسمی و در همان حال راحت می‌سازد. برای روزهای کاری و قرارهای بعدازظهر.',
    fabric: 'مخلوط پشم-ویسکوز، آستر نخی',
    care: 'خشک‌شویی توصیه می‌شود',
    details: ['یقه برگردان', 'دو جیب کاربردی', 'فرم ساختارمند', 'طول روی زانو'],
    images: [
      image('pro-manto-coat-01.jpg', 'مانتو کتی — نمای جلو', 'photo-1490481651871-ab68de25d43d'),
      image('pro-manto-coat-02.jpg', 'مانتو کتی — جزئیات یقه', 'photo-1515886657613-9f3515b0c78f'),
      image('pro-manto-coat-03.jpg', 'مانتو کتی — نمای پشت', 'photo-1483985988355-763728e1935b'),
    ],
    colors: pick(colors, ['black', 'brown', 'cream']),
    sizes: coreSizes,
    variations: buildVariations(
      'CL-MANTO-02',
      pick(colors, ['black', 'brown', 'cream']),
      coreSizes,
      ['brown:l'],
    ),
    featured: false,
    bestsellerRank: 8,
    publishedAt: '2026-10-15',
    tags: ['مانتو', 'کتی'],
    crossSells: ['shomiz-classic', 'shalvar-straight', 'knit-pullover'],
  },
  {
    id: 109,
    sku: 'CL-SHOMIZ-02',
    slug: 'shomiz-striped',
    name: 'شومیز راه‌راه',
    category: 'shomiz',
    regularPrice: 820_000,
    shortDescription:
      'شومیز راه‌راه با یقه دیپلمات و پارچه‌ای سبک برای روزهای گرم.',
    description:
      'راه‌راه‌های باریک و منظم، سادگی این شومیز را به یک انتخاب همیشگی تبدیل می‌کند. پارچه نخی سبک، تنفس‌پذیر است و یقه دیپلمات فرمی رسمی‌تر به آن می‌دهد.',
    fabric: '۱۰۰٪ پنبه',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، اتوی گرم',
    details: ['یقه دیپلمات', 'برش آزاد', 'آستین بلند', 'پارچه تنفس‌پذیر'],
    images: [
      image('pro-shomiz-striped-01.jpg', 'شومیز راه‌راه — نمای جلو', 'photo-1591047139829-d91aecb6caea'),
      image('pro-shomiz-striped-02.jpg', 'شومیز راه‌راه — جزئیات راه‌راه', 'photo-1595777457583-95e059d581b8'),
      image('pro-shomiz-striped-03.jpg', 'شومیز راه‌راه — نمای کنار', 'photo-1524250502761-1ac6f2e30d43'),
    ],
    colors: pick(colors, ['sky', 'rose', 'white']),
    sizes: fullSizes,
    variations: buildVariations(
      'CL-SHOMIZ-02',
      pick(colors, ['sky', 'rose', 'white']),
      fullSizes,
      ['sky:xxl', 'white:xxl'],
    ),
    featured: false,
    publishedAt: '2026-09-30',
    tags: ['راه‌راه', 'نخی'],
    crossSells: ['shalvar-straight', 'skirt-long', 'manto-linen-summer'],
  },
  {
    id: 110,
    sku: 'CL-DAMAN-01',
    slug: 'skirt-long',
    name: 'دامن بلند',
    category: 'daman',
    regularPrice: 980_000,
    shortDescription:
      'دامن بلند با برش اریب و حرکت نرم پارچه؛ مناسب چهار فصل.',
    description:
      'برش اریب باعث می‌شود پارچه با هر قدم نرم حرکت کند. کمر کشی پنهان، فرم را ساده نگه می‌دارد و طول بلند آن با کفش تخت و پاشنه هر دو هماهنگ است.',
    fabric: 'کرپ ویسکوز',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، آویزان کردن برای خشک شدن',
    details: ['برش اریب', 'کمر کشی پنهان', 'طول مچ پا', 'بدون آستر'],
    images: [
      image('pro-skirt-long-01.jpg', 'دامن بلند — نمای جلو', 'photo-1496747611176-843222e1e57c'),
      image('pro-skirt-long-02.jpg', 'دامن بلند — حرکت پارچه', 'photo-1475180098004-ca77a66827be'),
      image('pro-skirt-long-03.jpg', 'دامن بلند — جزئیات کمر', 'photo-1487412720507-e7ab37603c6f'),
    ],
    colors: pick(colors, ['black', 'cream', 'olive']),
    sizes: pick(sizes, ['XS', 'S', 'M', 'L']),
    variations: buildVariations(
      'CL-DAMAN-01',
      pick(colors, ['black', 'cream', 'olive']),
      pick(sizes, ['XS', 'S', 'M', 'L']),
      ['cream:l'],
    ),
    featured: false,
    publishedAt: '2026-10-09',
    tags: ['دامن', 'بلند'],
    crossSells: ['shomiz-striped', 'knit-pullover', 'vest-women'],
  },
  {
    id: 111,
    sku: 'CL-VEST-01',
    slug: 'vest-women',
    name: 'وست زنانه',
    category: 'vest',
    regularPrice: 1_650_000,
    salePrice: 1_320_000,
    shortDescription:
      'وست ساختارمند با دکمه‌های فلزی و فرم کوتاه؛ لایه‌ای برای تکمیل استایل.',
    description:
      'وستی که روی شومیز، بافت و حتی پیراهن می‌نشیند. پارچه با کمی ضخامت، فرم ساختارمند خود را حفظ می‌کند و دکمه‌های فلزی مات، جزئیات لوکس آن هستند.',
    fabric: 'مخلوط پشم-پلی‌استر، آستر ساتن',
    care: 'خشک‌شویی توصیه می‌شود',
    details: ['دکمه‌های فلزی مات', 'فرم کوتاه', 'جیب فیله', 'آستر کامل'],
    images: [
      image('pro-vest-women-01.jpg', 'وست زنانه — نمای جلو', 'photo-1485462537746-965f33f7f6a7'),
      image('pro-vest-women-02.jpg', 'وست زنانه — جزئیات دکمه', 'photo-1503342217505-b0a15ec3261c'),
      image('pro-vest-women-03.jpg', 'وست زنانه — نمای کنار', 'photo-1487222477894-8943e31ef7b2'),
    ],
    colors: pick(colors, ['cream', 'black', 'cherry']),
    sizes: pick(sizes, ['XS', 'S', 'M', 'L']),
    variations: buildVariations(
      'CL-VEST-01',
      pick(colors, ['cream', 'black', 'cherry']),
      pick(sizes, ['XS', 'S', 'M', 'L']),
      ['cherry:xs', 'cream:l'],
    ),
    featured: true,
    bestsellerRank: 9,
    publishedAt: '2026-11-06',
    tags: ['وست', 'لایه'],
    crossSells: ['shomiz-classic', 'dress-evening', 'kot-minimal'],
  },
  {
    id: 112,
    sku: 'CL-BLOUSE-01',
    slug: 'blouse-longsleeve',
    name: 'بلوز آستین بلند',
    category: 'shomiz',
    regularPrice: 690_000,
    shortDescription:
      'بلوز نازک با آستین بلند و یقه ساده؛ پایه‌ای برای هر لایه‌بندی.',
    description:
      'بلوزی نازک و سبک که زیر کت، وست یا بافت بی‌دردسر می‌نشیند. پارچه ساتن مات با درخشش ملایم، ظاهری مرتب و در همان حال راحت می‌سازد.',
    fabric: 'ساتن مات ویسکوز',
    care: 'شست‌وشوی دستی با آب سرد، اتوی ملایم',
    details: ['آستین بلند', 'یقه گرد ساده', 'برش نیمه‌جذب', 'پارچه مات'],
    images: [
      image('pro-blouse-longsleeve-01.jpg', 'بلوز آستین بلند — نمای جلو', 'photo-1487222477894-8943e31ef7b2'),
      image('pro-blouse-longsleeve-02.jpg', 'بلوز آستین بلند — جزئیات پارچه', 'photo-1595777457583-95e059d581b8'),
      image('pro-blouse-longsleeve-03.jpg', 'بلوز آستین بلند — نمای کنار', 'photo-1502716119720-b23a93e5fe1b'),
    ],
    colors: pick(colors, ['white', 'beige', 'black']),
    sizes: pick(sizes, ['XS', 'S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-BLOUSE-01',
      pick(colors, ['white', 'beige', 'black']),
      pick(sizes, ['XS', 'S', 'M', 'L', 'XL']),
      ['white:xl'],
    ),
    featured: false,
    publishedAt: '2026-10-01',
    tags: ['بلوز', 'پایه'],
    crossSells: ['vest-women', 'kot-minimal', 'skirt-long'],
  },
  {
    id: 113,
    sku: 'CL-PALTO-01',
    slug: 'palto-cashmere',
    name: 'پالتو کشمیر بلند',
    category: 'palto',
    regularPrice: 4_200_000,
    salePrice: 3_480_000,
    shortDescription:
      'پالتوی بلند با لمس کشمیر، یقه انگلیسی و برش راسته‌ی کشیده.',
    description:
      'پالتویی که وزن و گرمای واقعی دارد. مخلوط کشمیر، لمسی نرم و در همان حال دوامی بالا می‌سازد و برش راسته‌ی بلند، قد را کشیده‌تر نشان می‌دهد. آستر ساتن، پوشیدن آن را روی لباس‌های ضخیم هم راحت می‌کند.',
    fabric: '۷۰٪ پشم، ۲۰٪ کشمیر، ۱۰٪ پلی‌استر',
    care: 'خشک‌شویی، نگهداری در کاور پارچه‌ای',
    details: ['یقه انگلیسی', 'برش راسته بلند', 'آستر ساتن', 'دو جیب مخفی'],
    images: [
      image('pro-palto-cashmere-01.jpg', 'پالتو کشمیر بلند — نمای جلو', 'photo-1548624313-0396c75e4b1a'),
      image('pro-palto-cashmere-02.jpg', 'پالتو کشمیر بلند — جزئیات پارچه', 'photo-1539109136881-3be0616acf4b'),
      image('pro-palto-cashmere-03.jpg', 'پالتو کشمیر بلند — نمای پشت', 'photo-1490481651871-ab68de25d43d'),
    ],
    colors: pick(colors, ['camel', 'black', 'grey']),
    sizes: pick(sizes, ['S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-PALTO-01',
      pick(colors, ['camel', 'black', 'grey']),
      pick(sizes, ['S', 'M', 'L', 'XL']),
      ['grey:m'],
    ),
    featured: true,
    bestsellerRank: 10,
    publishedAt: '2026-11-24',
    tags: ['پالتو', 'کشمیر', 'زمستانی'],
    crossSells: ['knit-pullover', 'kot-minimal', 'shalvar-straight'],
  },
  {
    id: 114,
    sku: 'CL-JACKET-01',
    slug: 'kapshan-puffer',
    name: 'کاپشن پفی زنانه',
    category: 'kapshan',
    regularPrice: 2_150_000,
    shortDescription:
      'کاپشن پفی سبک با کلاه جدا‌شدنی و دوخت عرضی؛ گرم و کم‌حجم.',
    description:
      'کاپشنی که در کیف جا می‌شود و در سرما گرم نگه می‌دارد. دوخت عرضی، حجم را کنترل می‌کند و کلاه جدا‌شدنی آن را برای روزهای خشک و بارانی آماده می‌کند.',
    fabric: 'رویه نایلون ضدآب، پرکننده الیاف میکرو',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، خشک کردن با توپ‌های خشک‌کن',
    details: ['کلاه جدا‌شدنی', 'دوخت عرضی', 'زیپ دوطرفه', 'جیب داخلی'],
    images: [
      image('pro-kapshan-puffer-01.jpg', 'کاپشن پفی زنانه — نمای جلو', 'photo-1550614000-4895a10e1bfd'),
      image('pro-kapshan-puffer-02.jpg', 'کاپشن پفی زنانه — جزئیات دوخت', 'photo-1548624313-0396c75e4b1a'),
      image('pro-kapshan-puffer-03.jpg', 'کاپشن پفی زنانه — نمای پشت', 'photo-1552374196-c4e7ffc6e126'),
    ],
    colors: pick(colors, ['black', 'cream', 'olive']),
    sizes: pick(sizes, ['S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-JACKET-01',
      pick(colors, ['black', 'cream', 'olive']),
      pick(sizes, ['S', 'M', 'L', 'XL']),
      ['olive:s', 'cream:xl'],
    ),
    featured: false,
    publishedAt: '2026-11-15',
    tags: ['کاپشن', 'زمستانی'],
    crossSells: ['knit-pullover', 'shalvar-straight', 'manto-coat'],
  },
  {
    id: 115,
    sku: 'CL-TSHIRT-01',
    slug: 'tshirt-oversize',
    name: 'تیشرت نخی اورسایز',
    category: 'tshirt',
    regularPrice: 420_000,
    shortDescription:
      'تیشرت نخی با فرم اورسایز، یقه گرد و آستین کوتاه؛ پایه‌ی هر استایل روزمره.',
    description:
      'پنبه‌ی سنگین با بافت متراکم که پس از شست‌وشو فرم خود را حفظ می‌کند. فرم اورسایز و دوخت تمیز شانه، آن را از یک تیشرت ساده به یک قطعه‌ی همیشگی تبدیل می‌کند.',
    fabric: '۱۰۰٪ پنبه ۲۴۰ گرم',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، اتوی متوسط',
    details: ['فرم اورسایز', 'یقه گرد تقویت‌شده', 'آستین کوتاه', 'پنبه ۲۴۰ گرم'],
    images: [
      image('pro-tshirt-oversize-01.jpg', 'تیشرت نخی اورسایز — نمای جلو', 'photo-1523381210434-271e8be1f52b'),
      image('pro-tshirt-oversize-02.jpg', 'تیشرت نخی اورسایز — جزئیات پارچه', 'photo-1516762689617-e1cffcef479d'),
      image('pro-tshirt-oversize-03.jpg', 'تیشرت نخی اورسایز — نمای پشت', 'photo-1503342217505-b0a15ec3261c'),
    ],
    colors: pick(colors, ['white', 'black', 'beige']),
    sizes: pick(sizes, ['S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-TSHIRT-01',
      pick(colors, ['white', 'black', 'beige']),
      pick(sizes, ['S', 'M', 'L', 'XL']),
      ['beige:s'],
    ),
    featured: false,
    publishedAt: '2026-09-20',
    tags: ['تیشرت', 'نخی', 'روزمره'],
    crossSells: ['shalvar-straight', 'kapshan-puffer', 'vest-women'],
  },
  {
    id: 116,
    sku: 'CL-TSHIRT-02',
    slug: 'tshirt-graphic',
    name: 'تیشرت طرح‌دار',
    category: 'tshirt',
    regularPrice: 490_000,
    salePrice: 390_000,
    shortDescription:
      'تیشرت نخی با چاپ ساده و فرم راسته؛ مناسب استایل روزمره.',
    description:
      'چاپ مینیمال با رنگ‌های خنثی روی پنبه‌ی نرم. فرم راسته و یقه گرد کلاسیک، آن را به گزینه‌ای ساده برای روزهای عادی تبدیل می‌کند.',
    fabric: '۱۰۰٪ پنبه ۱۸۰ گرم',
    care: 'شست‌وشوی ماشینی در دمای ۳۰ درجه، چاپ را از پشت اتو کنید',
    details: ['چاپ مینیمال', 'فرم راسته', 'یقه گرد', 'پنبه نرم'],
    images: [
      image('pro-tshirt-graphic-01.jpg', 'تیشرت طرح‌دار — نمای جلو', 'photo-1516762689617-e1cffcef479d'),
      image('pro-tshirt-graphic-02.jpg', 'تیشرت طرح‌دار — جزئیات چاپ', 'photo-1523381210434-271e8be1f52b'),
      image('pro-tshirt-graphic-03.jpg', 'تیشرت طرح‌دار — نمای پشت', 'photo-1520975954732-35dd22299614'),
    ],
    colors: pick(colors, ['white', 'grey', 'rose']),
    sizes: pick(sizes, ['S', 'M', 'L', 'XL']),
    variations: buildVariations(
      'CL-TSHIRT-02',
      pick(colors, ['white', 'grey', 'rose']),
      pick(sizes, ['S', 'M', 'L', 'XL']),
      ['rose:l'],
    ),
    featured: false,
    publishedAt: '2026-11-08',
    tags: ['تیشرت', 'چاپ'],
    crossSells: ['shalvar-straight', 'tshirt-oversize', 'kapshan-puffer'],
  },
];

export const productBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);
