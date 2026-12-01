import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { Hero } from '../components/home/Hero';
import {
  AboutBrand,
  NewCollection,
  NewsletterSection,
  SaleBanner,
} from '../components/home/HomeSections';
import { ProductGrid } from '../components/product/ProductCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { bestsellers, featuredProducts } from '../lib/catalog';

export function Home() {
  return (
    <>
      <Hero />
      <CategoryShowcase />

      <section className="section section--cream" id="bestsellers">
        <div className="shell">
          <SectionHeading
            eyebrow="پرفروش‌ترین‌ها"
            title="انتخاب مشتریان"
            lead="قطعه‌هایی که بیشتر از همه انتخاب شده‌اند؛ امتحان‌شده و محبوب."
            linkLabel="مشاهده همه"
            linkTo="/shop?sort=bestselling"
          />
          <ProductGrid products={bestsellers(4)} />
        </div>
      </section>

      <NewCollection />
      <SaleBanner />

      <section className="section section--white">
        <div className="shell">
          <SectionHeading
            eyebrow="محصولات منتخب"
            title="انتخاب سردبیر"
            lead="از میان کالکشن این فصل، قطعه‌هایی که بیشتر از همه دوست داشتیم."
            linkLabel="مشاهده همه"
            linkTo="/shop?sort=featured"
          />
          <ProductGrid products={featuredProducts(4)} />
        </div>
      </section>

      <AboutBrand />
      <NewsletterSection />
    </>
  );
}
