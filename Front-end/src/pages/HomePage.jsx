import { useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import ProductCard from '../components/common/ProductCard.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import StoreHeader from '../components/layout/StoreHeader.jsx';
import {
  BenefitsBar,
  BrandStrip,
  CategoriesSection,
  FeaturedProductsSection,
  HeroSection,
  HotDealsSection,
  InstagramSection,
  LatestNewsSection,
  NewsletterSection,
  SaleBanner,
  StoreFooter,
  SummerBanner,
  TestimonialsSection,
} from '../components/sections/StoreSections.jsx';
import { PRODUCTS } from '../data/products.js';
import { addToCart } from '../features/cart/cartSlice.js';

const container = 'mx-auto max-w-[1320px] px-4';

export default function HomePage() {
  const [searchValue, setSearchValue] = useState('');
  const dispatch = useDispatch();
  const visibleProducts = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    return query
      ? PRODUCTS.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query))
      : PRODUCTS;
  }, [searchValue]);

  const productCards = visibleProducts.length ? (
    visibleProducts.slice(0, 10).map((product) => (
      <ProductCard key={product.id} product={product} onAdd={(item) => dispatch(addToCart(item))} />
    ))
  ) : (
    <p className="col-span-full rounded-lg bg-[#f7faf7] p-8 text-center text-sm text-[#777]">
      No produce matched “{searchValue}”. Try another search.
    </p>
  );

  return (
    <div className="min-h-screen bg-white text-ink">
      <StoreHeader searchValue={searchValue} onSearchChange={setSearchValue} />
      <main>
        <HeroSection />
        <BenefitsBar />
        <CategoriesSection />
        {searchValue.trim() ? (
          <section className={`${container} py-10 sm:py-14`} id="products">
            <SectionHeading title="Search Results" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{productCards}</div>
          </section>
        ) : (
          <>
            <HotDealsSection />
            <SaleBanner />
            <FeaturedProductsSection />
            <SummerBanner />
            <LatestNewsSection />
            <TestimonialsSection />
            <BrandStrip />
            <InstagramSection />
          </>
        )}
        <NewsletterSection />
      </main>
      <StoreFooter />
    </div>
  );
}
