import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { wpImage } from '../../lib/image';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import './CategoryShowcase.css';

export function CategoryShowcase() {
  return (
    <section className="section section--white category-showcase" id="categories">
      <div className="shell">
        <SectionHeading
          eyebrow="دسته‌بندی محصولات"
          title="کالکشن را انتخاب کن"
          lead="از مانتوهای روزمره تا لباس‌های مجلسی؛ هر دسته با پارچه و برشی متفاوت انتخاب شده است."
          linkLabel="همه محصولات"
          linkTo="/shop"
        />

        <div className="category-grid">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={(index % 4) * 60}>
              <Link
                to={`/shop?category=${category.slug}`}
                className="category-tile"
              >
                <SmartImage
                  src={wpImage(category.image)}
                  fallback={category.fallback}
                  alt={category.name}
                  ratio="4 / 5"
                  className="category-tile__media"
                  sizes="(max-width: 720px) 50vw, 25vw"
                />
                <span className="category-tile__veil" aria-hidden="true" />
                <span className="category-tile__label">
                  <span className="category-tile__name">{category.name}</span>
                  <span className="category-tile__en latin">{category.nameEn}</span>
                </span>
                <span className="category-tile__cta" aria-hidden="true">
                  <Icon name="arrow" size={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
