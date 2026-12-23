import { useState } from 'react';
import {
  ArrowRight, Headphones, Leaf, RefreshCcw, ShieldCheck, Star, Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../../data/products.js';
import ProductCard from '../common/ProductCard.jsx';
import SectionHeading from '../common/SectionHeading.jsx';

const container = 'mx-auto max-w-[1320px] px-4';

export function HeroSection() {
  return (
    <section className={`${container} py-6 sm:py-8`} id="top">
      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <div
          className="relative flex min-h-[430px] items-center overflow-hidden bg-cover bg-center px-7 py-10 text-white sm:min-h-[560px] sm:px-12 lg:px-14"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(20,35,21,.58), rgba(20,35,21,.02)), url('/images/0c993fa1e3446b7d29575d3d991b00a479103bab.webp')" }}
        >
          <div className="relative z-10 max-w-[500px]">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-white/90">Welcome to Ecobazar</p>
            <h1 className="text-[42px] font-semibold leading-[1.08] tracking-tight sm:text-[58px]">Fresh &amp; Healthy<br />Organic Food</h1>
            <div className="mt-7 flex items-center gap-4">
              <span className="text-sm">Sale up to</span>
              <span className="border-l border-white/50 pl-4 text-3xl font-semibold text-[#ff8a00]">30% OFF</span>
            </div>
            <p className="mt-3 text-sm text-white/90">Free shipping on all your order.</p>
            <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white">
              Shop now <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <div
            className="relative flex min-h-[250px] items-center overflow-hidden bg-cover bg-center px-7 py-8 text-white sm:min-h-0 lg:min-h-[268px]"
            style={{ backgroundImage: "linear-gradient(90deg, rgba(25,34,19,.65), rgba(25,34,19,.03)), url('/images/1a38ed3e9aabb671cc35be935fcff80a3b3c0f69.webp')" }}
          >
            <div className="relative max-w-[240px]">
              <p className="text-xs font-medium uppercase tracking-[.14em]">Summer Sale</p>
              <h2 className="mt-1 text-[36px] font-semibold leading-none">75% OFF</h2>
              <p className="mt-3 text-sm">Only Fruit &amp; Vegetable</p>
              <Link to="/shop" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#ffcf77]">
                Shop Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div
            className="relative flex min-h-[250px] items-center overflow-hidden bg-cover bg-center px-7 py-8 text-white sm:min-h-0 lg:min-h-[268px]"
            style={{ backgroundImage: "linear-gradient(90deg, rgba(20,40,25,.66), rgba(20,40,25,.08)), url('/images/a4634113f6d6a27ca8a91430a85ffc7700edf9ab.webp')" }}
          >
            <div className="relative max-w-[270px]">
              <p className="text-xs font-medium uppercase tracking-[.14em]">Best Deal</p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight">Special Products<br />Deal of the Month</h2>
              <Link to="/shop" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#ffcf77]">
                Shop Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const benefits = [
  { icon: Truck, title: 'Free Shipping', copy: 'Free shipping on all your order' },
  { icon: Headphones, title: 'Customer Support 24/7', copy: 'Instant access to Support' },
  { icon: ShieldCheck, title: '100% Secure Payment', copy: 'We ensure your money is save' },
  { icon: RefreshCcw, title: 'Money-Back Guarantee', copy: '30 Days Money-Back Guarantee' },
];

export function BenefitsBar() {
  return (
    <section className={`${container} pb-10`} aria-label="Shopping benefits">
      <div className="grid border border-line bg-white py-6 shadow-[0_8px_30px_rgba(0,0,0,.06)] sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, copy }) => (
          <div key={title} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-[#f5fbf5] lg:justify-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#edf7ee] text-brand transition-colors hover:bg-brand hover:text-white"><Icon size={23} /></span>
            <span>
              <strong className="block text-sm font-medium text-ink">{title}</strong>
              <small className="mt-1 block text-xs text-[#777]">{copy}</small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CategoriesSection() {
  return (
    <section className={`${container} py-10 sm:py-14`} id="categories">
      <SectionHeading title="Popular Categories" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {CATEGORIES.map((category) => (
          <Link
            to="/shop"
            key={category.name}
            className="group flex min-h-[185px] flex-col items-center justify-center border border-line px-3 py-5 text-center transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-[0_0_16px_rgba(32,181,38,0.16)]"
          >
            <img className="h-[105px] w-full object-contain transition-transform duration-300 group-hover:scale-105" src={`/images/${category.image}.webp`} alt="" loading="lazy" />
            <span className="mt-3 text-sm font-medium text-ink transition-colors group-hover:text-brand">{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProductSection({ title, products, id, className = '' }) {
  return (
    <section className={`${container} py-10 sm:py-14 ${className}`} id={id}>
      <SectionHeading title={title} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

export function HotDealsSection({ products = PRODUCTS.slice(0, 10) }) {
  return <ProductSection title="Popular Products" products={products} id="products" />;
}

export function SaleBanner() {
  return (
    <section
      className={`${container} py-8`}
      aria-label="Sale of the month"
    >
      <div
        className="relative flex min-h-[340px] items-center overflow-hidden bg-cover bg-center px-7 py-10 text-white sm:px-14"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(15,27,19,.78), rgba(15,27,19,.08)), url('/images/627de77363d3144b88888de997dd16b7dda7316e.webp')" }}
      >
        <div className="relative z-10 max-w-[540px]">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-[#ffcf77]">Sale of the Month</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">Best Deals</h2>
          <Countdown />
          <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">
            Shop Now <ArrowRight size={17} />
          </Link>
        </div>
        <div className="absolute right-8 top-8 hidden rounded-full border border-white/40 bg-white/10 px-6 py-5 text-center backdrop-blur sm:block">
          <span className="block text-3xl font-semibold">64%</span><span className="text-xs font-medium uppercase">Off</span>
        </div>
      </div>
    </section>
  );
}

function Countdown() {
  const units = [['00', 'Days'], ['02', 'Hours'], ['18', 'Mins'], ['46', 'Secs']];
  return (
    <div className="mt-6 flex items-center gap-2 sm:gap-3" aria-label="Sale countdown">
      {units.map(([value, unit], index) => (
        <span key={unit} className="flex items-center gap-2 sm:gap-3">
          <span className="min-w-[58px] rounded bg-white px-3 py-2 text-center text-ink">
            <strong className="block text-xl font-semibold">{value}</strong><small className="text-[10px] uppercase text-[#777]">{unit}</small>
          </span>
          {index < units.length - 1 && <span className="text-lg font-semibold">:</span>}
        </span>
      ))}
    </div>
  );
}

export function FeaturedProductsSection({ products = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2], PRODUCTS[3], PRODUCTS[4]] }) {
  return <ProductSection title="Featured Products" products={products} />;
}

export function SummerBanner() {
  return (
    <section className={container}>
      <div
        className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center px-7 py-9 text-white sm:px-14"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(20,35,22,.55), rgba(20,35,22,.06)), url('/images/736ac341802327b2806c879e76b9b8612d16e984.webp')" }}
      >
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-medium uppercase tracking-[.16em]">Summer Sale</p>
          <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">37% OFF</h2>
          <p className="mt-3 max-w-lg text-sm text-white/90">Free on all your order, Free Shipping and 30 days money-back guarantee</p>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white">Shop Now <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}

const news = [
  { day: '18', month: 'Nov', title: 'Curabitur porttitor orci eget neque accumsan venenatis.', image: 'b240b69f2bbcc68461d38ed912b51ad7c3f6d98c' },
  { day: '29', month: 'Jan', title: 'Eget lobortis lorem lacinia. Vivamus pharetra semper.', image: 'f87af2f32ec9948704779cc1207f43ddb423f68c' },
  { day: '21', month: 'Feb', title: 'Maecenas blandit risus elementum mauris malesuada.', image: '15a0db501a23756bc3e4509ce5cf89b676174358' },
];

export function LatestNewsSection() {
  return (
    <section className={`${container} py-10 sm:py-14`}>
      <SectionHeading title="Latest News" to="/blog" />
      <div className="grid gap-5 md:grid-cols-3">
        {news.map((item) => (
          <article key={item.title} className="group overflow-hidden rounded-lg border border-line transition-shadow hover:shadow-lg">
            <Link to="/blog/post" className="relative block h-56 overflow-hidden">
              <img src={`/images/${item.image}.webp`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-4 left-4 rounded bg-white px-3 py-2 text-center shadow">
                <strong className="block text-lg leading-none">{item.day}</strong><small className="text-[10px] uppercase text-[#777]">{item.month}</small>
              </span>
            </Link>
            <div className="p-5">
              <p className="text-xs text-[#777]">Food <span className="mx-2">·</span> By Admin <span className="mx-2">·</span> 65 Comments</p>
              <h3 className="mt-3 text-base font-medium leading-6 text-ink transition-colors group-hover:text-brand">{item.title}</h3>
              <Link to="/blog/post" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark">Read More <ArrowRight size={16} /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const testimonials = [
  { name: 'Robert Fox', role: 'Customer', image: '8aaf3438e4ab93797e12ae06ade132c93d0f48ef' },
  { name: 'Dianne Russell', role: 'Customer', image: '9e9cfe7c70b67e3f9be8eccd8bedc335dbfc75bd' },
  { name: 'Eleanor Pena', role: 'Customer', image: 'db86abb1a823f430c1399b229ed7f2b19c207404' },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#f2f2f2] py-12 sm:py-16">
      <div className={container}>
        <SectionHeading title="Client Testimonials" />
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((person) => (
            <article key={person.name} className="rounded-lg bg-white p-6 transition-shadow hover:shadow-lg">
              <span className="text-4xl leading-none text-brand">“</span>
              <p className="mt-2 text-sm leading-6 text-[#666]">Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales.</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img className="h-12 w-12 rounded-full object-cover" src={`/images/${person.image}.webp`} alt="" loading="lazy" />
                  <span><strong className="block text-sm font-medium">{person.name}</strong><small className="text-xs text-[#777]">{person.role}</small></span>
                </div>
                <span className="flex gap-0.5 text-[#ff8a00]" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" />)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandStrip() {
  return (
    <section className={`${container} grid grid-cols-2 items-center gap-6 py-10 text-center text-xl font-semibold text-[#9b9b9b] sm:grid-cols-3 lg:grid-cols-6`}>
      {['Steps', 'Mango', 'FOOD', 'FOOD', 'Book Off', 'G Series'].map((brand, index) => (
        <span key={`${brand}-${index}`} className="transition-colors hover:text-brand">{brand}</span>
      ))}
    </section>
  );
}

export function InstagramSection() {
  const images = [
    'a092562e6419953a4b02a8ef7292fc0b675a12ba',
    '95659e665db4588ccdfd1cc30428ad519b922885',
    '401b95bd2008c77c10030f04e796e24e05add6a7',
    '53663b4db1be6385f785c405e7bd55648fd2580a',
    '320191d9d4aeded9697cef7af978a51c5aaa60a8',
    'f1eabc95dc84cef49e3fd166888b907d60b8a0a6',
  ];
  return (
    <section className={`${container} py-10 sm:py-14`}>
      <h2 className="mb-6 text-center text-2xl font-semibold text-ink">Follow us on Instagram</h2>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-4">
        {images.map((image) => (
          <a key={image} href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden rounded-lg">
            <img className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" src={`/images/${image}.webp`} alt="Fresh produce from Ecobazar" loading="lazy" />
            <span className="absolute inset-0 grid place-items-center bg-brand/0 text-white transition-colors group-hover:bg-brand/40">Instagram</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-[#f2f2f2] py-10 sm:py-12" id="newsletter">
      <div className={`${container} flex flex-col gap-6 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h2 className="text-xl font-semibold text-ink">Subscribe our Newsletter</h2>
          <p className="mt-2 max-w-xl text-sm text-[#777]">Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna.</p>
        </div>
        <form className="flex w-full max-w-[500px] overflow-hidden rounded-full bg-white shadow-sm" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
          <input id="newsletter-email" type="email" placeholder="Your email address" required className="min-w-0 flex-1 px-5 py-3 text-sm outline-none" />
          <button type="submit" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Subscribe</button>
        </form>
        {submitted && <p role="status" className="text-sm font-medium text-brand">Thanks for subscribing!</p>}
      </div>
    </section>
  );
}

export function StoreFooter() {
  return (
    <footer className="bg-[#1a1a1a] py-12 text-white">
      <div className={`${container} grid gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]`}>
        <div>
          <Link to="/" className="flex items-center gap-2 text-2xl font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-[12px_12px_12px_4px] bg-brand text-[27px] leading-none">e</span> Ecobazar
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum magna congue nec.</p>
          <p className="mt-5 text-sm font-medium"><a href="tel:+12195550114" className="hover:text-brand">(219) 555-0114</a> <span className="mx-2 text-white/40">or</span> <a href="mailto:proxy@gmail.com" className="hover:text-brand">Proxy@gmail.com</a></p>
        </div>
        <FooterLinks title="My Account" links={[['My Account', '/dashboard'], ['Order History', '/orders'], ['Shopping Cart', '/cart'], ['Wishlist', '/wishlist']]} />
        <FooterLinks title="Helps" links={[['Contact', '/contact'], ['FAQs', '/faqs'], ['Terms & Condition', '/terms'], ['Privacy Policy', '/privacy']]} />
        <FooterLinks title="Proxy" links={[['About', '/about'], ['Shop', '/shop'], ['Blog', '/blog'], ['Track Order', '/track-order']]} />
      </div>
      <div className={`${container} mt-10 border-t border-white/10 pt-5 text-xs text-white/50`}>
        © {new Date().getFullYear()} Ecobazar. All Rights Reserved.
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-medium">{title}</h3>
      <ul className="space-y-3 text-sm text-white/60">
        {links.map(([label, to]) => <li key={label}><Link className="transition-colors hover:text-brand" to={to}>{label}</Link></li>)}
      </ul>
    </div>
  );
}
