import type { Category } from '../types';
import { stockPhoto, wpImage } from '../lib/image';

export const categories: Category[] = [
  {
    slug: 'manto',
    name: 'مانتو',
    nameEn: 'Manto',
    image: 'category-manto.jpg',
    fallback: stockPhoto('photo-1515886657613-9f3515b0c78f'),
    blurb: 'مانتوهای جمع‌وجور با پارچه‌های خنک و برش‌های معمارانه',
  },
  {
    slug: 'majlesi',
    name: 'لباس مجلسی',
    nameEn: 'Evening',
    image: 'category-majlesi.jpg',
    fallback: stockPhoto('photo-1566174053879-31528523f8ae'),
    blurb: 'برای شب‌هایی که باید به‌یاد بمانند',
  },
  {
    slug: 'shomiz',
    name: 'شومیز',
    nameEn: 'Shirt',
    image: 'category-shomiz.jpg',
    fallback: stockPhoto('photo-1595777457583-95e059d581b8'),
    blurb: 'شومیزهای کلاسیک، ابریشمی و راه‌راه',
  },
  {
    slug: 'shalvar',
    name: 'شلوار',
    nameEn: 'Trousers',
    image: 'category-shalvar.jpg',
    fallback: stockPhoto('photo-1551232864-3f0890e580d9'),
    blurb: 'فرم‌های راسته، دم‌پا و پارچه‌ای',
  },
  {
    slug: 'baft',
    name: 'بافت و پلیور',
    nameEn: 'Knitwear',
    image: 'category-baft.jpg',
    fallback: stockPhoto('photo-1572804013309-59a88b7e92f1'),
    blurb: 'گرمای ملایم بافت‌های نرم',
  },
  {
    slug: 'palto',
    name: 'پالتو',
    nameEn: 'Coat',
    image: 'category-palto.jpg',
    fallback: stockPhoto('photo-1539109136881-3be0616acf4b'),
    blurb: 'پالتوهای بلند با دوخت تمیز',
  },
  {
    slug: 'vest',
    name: 'وست',
    nameEn: 'Vest',
    image: 'category-vest.jpg',
    fallback: stockPhoto('photo-1485462537746-965f33f7f6a7'),
    blurb: 'لایه‌ای برای تکمیل استایل',
  },
  {
    slug: 'kot-shalvar',
    name: 'کت و شلوار',
    nameEn: 'Suit',
    image: 'category-kot-shalvar.jpg',
    fallback: stockPhoto('photo-1490481651871-ab68de25d43d'),
    blurb: 'کت‌های ساختارمند و ست‌های رسمی',
  },
  {
    slug: 'set',
    name: 'ست زنانه',
    nameEn: 'Sets',
    image: 'category-set.jpg',
    fallback: stockPhoto('photo-1469334031218-e382a71b716b'),
    blurb: 'ست‌های هماهنگ برای استایل کامل',
  },
  {
    slug: 'tshirt',
    name: 'تیشرت',
    nameEn: 'T-Shirt',
    image: 'category-tshirt.jpg',
    fallback: stockPhoto('photo-1523381210434-271e8be1f52b'),
    blurb: 'تیشرت‌های نخی با فرم آزاد',
  },
  {
    slug: 'kapshan',
    name: 'کاپشن',
    nameEn: 'Jacket',
    image: 'category-jaket.jpg',
    fallback: stockPhoto('photo-1548624313-0396c75e4b1a'),
    blurb: 'کاپشن‌های سبک و پفی',
  },
  {
    slug: 'daman',
    name: 'دامن',
    nameEn: 'Skirt',
    image: 'category-daman.jpg',
    fallback: stockPhoto('photo-1496747611176-843222e1e57c'),
    blurb: 'دامن‌های بلند با حرکت نرم',
  },
];

export const categoryBySlug = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const categoryName = (slug: string) =>
  categoryBySlug(slug)?.name ?? 'کالکشن';

export const categoryImage = (slug: string) => {
  const category = categoryBySlug(slug);
  return {
    src: category ? wpImage(category.image) : '',
    fallback: category?.fallback ?? '',
    alt: category?.name ?? '',
  };
};
