import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Minus, Plus, Search, ShoppingBag, Star, Truck } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/common/ProductCard.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import StoreHeader from '../components/layout/StoreHeader.jsx';
import { NewsletterSection, StoreFooter } from '../components/sections/StoreSections.jsx';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import { addToCart, selectCartItems, selectCartTotal } from '../features/cart/cartSlice.js';

const container = 'mx-auto max-w-[1320px] px-4';

function PageFrame({ title, breadcrumb = [], children, showNewsletter = true }) {
  return (
    <div className="min-h-screen bg-white text-ink">
      <StoreHeader />
      <div className="bg-[#f2f2f2]">
        <div className={`${container} flex min-h-20 items-center justify-between gap-4 py-4`}>
          <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#777]">
            <Link to="/" className="transition-colors hover:text-brand">Home</Link>
            {breadcrumb.map((part) => <span key={part} className="flex items-center gap-2"><span className="text-[#aaa]">›</span><span>{part}</span></span>)}
          </nav>
        </div>
      </div>
      <main>{children}</main>
      {showNewsletter && <NewsletterSection />}
      <StoreFooter />
    </div>
  );
}

function PrimaryButton({ children, type = 'button', className = '', ...props }) {
  return (
    <button type={type} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 ${className}`} {...props}>
      {children}
    </button>
  );
}

export function ShopPage() {
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Featured');
  const products = useMemo(() => {
    let result = category === 'All' ? [...PRODUCTS] : PRODUCTS.filter((product) => product.category === category);
    if (sort === 'Price: low to high') result.sort((a, b) => a.price - b.price);
    if (sort === 'Price: high to low') result.sort((a, b) => b.price - a.price);
    return result;
  }, [category, sort]);

  return (
    <PageFrame title="Shop" breadcrumb={['Shop']}>
      <div className={`${container} grid gap-8 py-9 lg:grid-cols-[250px_1fr]`}>
        <aside className="space-y-7">
          <div>
            <h2 className="mb-4 text-base font-semibold">All Categories</h2>
            <ul className="space-y-2.5">
              {['All', ...new Set(PRODUCTS.map((product) => product.category))].map((item) => (
                <li key={item}>
                  <button type="button" onClick={() => setCategory(item)} className={`flex w-full items-center justify-between rounded px-2 py-2 text-left text-sm transition-colors hover:bg-[#f1f8f1] hover:text-brand ${category === item ? 'bg-[#f1f8f1] font-medium text-brand' : 'text-[#666]'}`}>
                    {item}<span className="text-xs text-[#999]">{item === 'All' ? PRODUCTS.length : PRODUCTS.filter((product) => product.category === item).length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line pt-5">
            <h2 className="mb-4 text-base font-semibold">Popular Categories</h2>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.slice(0, 4).map((item) => <Link key={item.name} to="/shop" onClick={() => setCategory('All')} className="rounded border border-line p-2 text-center text-xs transition-colors hover:border-brand hover:text-brand">{item.name}</Link>)}
            </div>
          </div>
          <Link to="/about" className="block overflow-hidden rounded-lg bg-[#edf7ee] p-5 transition-colors hover:bg-[#e2f2e4]">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">Best Deals</span>
            <strong className="mt-2 block text-xl">Organic food<br />at your door</strong>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">Explore <ArrowRight size={15} /></span>
          </Link>
        </aside>
        <section>
          <div className="mb-6 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#666]">We found <strong className="text-ink">{products.length}</strong> products for you</p>
            <label className="flex items-center gap-2 text-sm text-[#666]">
              Sort by:
              <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand">
                <option>Featured</option><option>Price: low to high</option><option>Price: high to low</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          {!products.length && <p className="py-16 text-center text-sm text-[#777]">No products in this category yet.</p>}
        </section>
      </div>
    </PageFrame>
  );
}

export function ProductPage({ tab = 'Description' }) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(tab);
  const { productId } = useParams();
  const dispatch = useDispatch();
  const product = PRODUCTS.find((item) => item.id === productId) || (productId ? null : PRODUCTS[0]);
  const tabs = ['Description', 'Additional Information', 'Customer Feedback'];

  if (!product) return <NotFoundPage />;

  function addProduct() {
    for (let index = 0; index < quantity; index += 1) dispatch(addToCart(product));
  }

  return (
    <PageFrame title="Product Details" breadcrumb={['Products', product.name]}>
      <div className={`${container} grid gap-10 py-10 lg:grid-cols-2`}>
        <div className="grid min-h-[420px] place-items-center rounded-lg border border-line bg-white p-8">
          <img src={`/images/${product.image}.webp`} alt={product.name} className="max-h-[390px] w-full object-contain" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-3xl font-semibold">{product.name}</h2>
            <span className="rounded bg-[#eaf7eb] px-2.5 py-1 text-xs font-medium text-brand">In Stock</span>
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm text-[#777]">
            <span className="flex items-center gap-1 text-[#ff8a00]"><Star size={15} fill="currentColor" /> {product.rating}</span>
            <span>·</span><span>4 Customer Feedback</span>
          </div>
          <div className="mt-5 border-y border-line py-4">
            <strong className="text-2xl font-semibold text-brand">${product.price.toFixed(2)}</strong>
            {product.oldPrice && <del className="ml-3 text-lg text-[#999]">${product.oldPrice.toFixed(2)}</del>}
            <p className="mt-2 text-sm text-[#777]">SKU: ECO-{product.id.toUpperCase()}</p>
          </div>
          <p className="mt-5 text-sm leading-7 text-[#666]">Fresh, carefully selected produce from trusted growers. Enjoy quality ingredients delivered to your home, ready for your next meal.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex h-12 items-center rounded-full border border-line">
              <button type="button" className="grid h-11 w-11 place-items-center text-[#666] transition-colors hover:text-brand" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span className="min-w-7 text-center text-sm">{quantity}</span>
              <button type="button" className="grid h-11 w-11 place-items-center text-[#666] transition-colors hover:text-brand" onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <PrimaryButton className="flex-1" onClick={addProduct}>Add to Cart <ShoppingBag size={17} /></PrimaryButton>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-[#666]"><Truck size={18} className="text-brand" /> Free shipping on orders over $50</p>
        </div>
      </div>
      <div className={`${container} pb-12`}>
        <div className="flex flex-wrap border-b border-line">
          {tabs.map((item) => (
            <button type="button" key={item} onClick={() => setActiveTab(item)} className={`border-b-2 px-5 py-4 text-sm transition-colors hover:text-brand ${activeTab === item ? 'border-brand font-semibold text-ink' : 'border-transparent text-[#777]'}`}>{item}</button>
          ))}
        </div>
        <div className="max-w-3xl py-6 text-sm leading-7 text-[#666]">
          {activeTab === 'Description' && 'Our fresh produce is selected with care and sourced from trusted farms. Store in a cool, dry place and enjoy as part of your everyday meals.'}
          {activeTab === 'Additional Information' && 'Product type: Organic produce. Origin: Locally sourced when in season. Storage: Keep refrigerated for best freshness.'}
          {activeTab === 'Customer Feedback' && 'Customers love the freshness and quality of this product. Share your feedback after placing an order.'}
        </div>
      </div>
    </PageFrame>
  );
}

export function BlogPage() {
  const articles = [
    { title: 'Curabitur porttitor orci eget neque accumsan venenatis.', image: 'b240b69f2bbcc68461d38ed912b51ad7c3f6d98c', date: '18 Nov' },
    { title: 'Eget lobortis lorem lacinia. Vivamus pharetra semper.', image: 'f87af2f32ec9948704779cc1207f43ddb423f68c', date: '29 Jan' },
    { title: 'Maecenas blandit risus elementum mauris malesuada.', image: '15a0db501a23756bc3e4509ce5cf89b676174358', date: '21 Feb' },
  ];
  return (
    <PageFrame title="Blog" breadcrumb={['Blog']}>
      <section className={`${container} py-10`}>
        <SectionHeading title="Latest News" />
        <div className="grid gap-5 md:grid-cols-3">
          {articles.map((article) => <article key={article.title} className="group overflow-hidden rounded-lg border border-line hover:shadow-lg">
            <Link to="/blog/post" className="block h-56 overflow-hidden"><img src={`/images/${article.image}.webp`} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" /></Link>
            <div className="p-5"><p className="text-xs text-[#777]">Food · By Admin · {article.date}</p><h2 className="mt-3 text-lg font-medium leading-7">{article.title}</h2><Link to="/blog/post" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">Read More <ArrowRight size={16} /></Link></div>
          </article>)}
        </div>
      </section>
    </PageFrame>
  );
}

export function BlogPostPage() {
  return (
    <PageFrame title="Blog" breadcrumb={['Blog', 'Organic food']}>
      <article className={`${container} max-w-4xl py-10`}>
        <img src="/images/b240b69f2bbcc68461d38ed912b51ad7c3f6d98c.webp" alt="Fresh produce on a table" className="max-h-[460px] w-full rounded-lg object-cover" />
        <p className="mt-6 text-sm text-[#777]">Food · By Admin · 65 Comments</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight">Curabitur porttitor orci eget neque accumsan venenatis</h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-[#666]">
          <p>Fresh, seasonal ingredients make everyday cooking more enjoyable. At Ecobazar, we believe good food starts with careful growing, thoughtful sourcing, and a little inspiration in the kitchen.</p>
          <p>Choose produce that is in season, store it with care, and let its natural flavor lead the way. Simple ingredients can make a memorable meal.</p>
          <h3 className="pt-2 text-xl font-semibold text-ink">Make freshness part of your routine</h3>
          <p>Explore the market for fresh fruits, vegetables, and pantry essentials selected for quality. We are here to make your weekly shop feel easy and rewarding.</p>
        </div>
        <Link to="/blog" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-brand hover:text-brand-dark"><ArrowLeft size={16} /> Back to Blog</Link>
      </article>
    </PageFrame>
  );
}

export function AboutPage() {
  return (
    <PageFrame title="About Us" breadcrumb={['About Us']}>
      <section className={`${container} grid items-center gap-10 py-12 md:grid-cols-2`}>
        <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-brand">Welcome to Ecobazar</p><h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">100% Trusted Organic Food Store</h2><p className="mt-5 text-sm leading-7 text-[#666]">We make it easier to bring fresh, thoughtfully sourced food to your table. From local growers to your kitchen, quality and care guide every step.</p><p className="mt-3 text-sm leading-7 text-[#666]">Our goal is a better everyday grocery experience: good products, friendly service, and a little more goodness in every shop.</p><Link to="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Shop Now <ArrowRight size={16} /></Link></div>
        <img src="/images/0c993fa1e3446b7d29575d3d991b00a479103bab.webp" alt="Fresh organic produce" className="w-full rounded-lg object-cover" />
      </section>
      <section className="bg-[#f2f2f2] py-12"><div className={`${container} grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>{[['18+', 'Years of experience'], ['12k+', 'Happy customers'], ['150+', 'Local growers'], ['100%', 'Fresh products']].map(([value, label]) => <div key={label} className="rounded-lg bg-white p-6 text-center transition-shadow hover:shadow-md"><strong className="text-3xl text-brand">{value}</strong><p className="mt-2 text-sm text-[#666]">{label}</p></div>)}</div></section>
    </PageFrame>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageFrame title="Contact Us" breadcrumb={['Contact Us']}>
      <section className={`${container} grid gap-8 py-10 lg:grid-cols-[.8fr_1.2fr]`}>
        <div className="space-y-4">
          {[['Visit Us', 'Lincoln- 344, Illinois, Chicago, USA'], ['Call Us', '(219) 555-0114'], ['Email Us', 'Proxy@gmail.com']].map(([title, detail]) => <div key={title} className="rounded-lg border border-line p-6 transition-colors hover:border-brand"><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm text-[#777]">{detail}</p></div>)}
        </div>
        <form className="rounded-lg border border-line p-6 sm:p-8" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
          <h2 className="text-2xl font-semibold">Leave us a Message</h2><p className="mt-2 text-sm text-[#777]">We will get back to you as soon as possible.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2"><input required placeholder="Your name" className="rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" /><input required type="email" placeholder="Email address" className="rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" /></div>
          <input placeholder="Subject" className="mt-4 w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />
          <textarea required placeholder="Message" rows="5" className="mt-4 w-full resize-y rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />
          <PrimaryButton type="submit" className="mt-5">Send Message <ArrowRight size={16} /></PrimaryButton>
          {sent && <p role="status" className="mt-4 text-sm font-medium text-brand">Thanks for reaching out. Your message is ready for our team.</p>}
        </form>
      </section>
    </PageFrame>
  );
}

export function AuthPage({ createAccount = false }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <PageFrame title={createAccount ? 'Create Account' : 'Sign In'} breadcrumb={[createAccount ? 'Create Account' : 'Sign In']}>
      <div className={`${container} flex justify-center py-12`}>
        <form className="w-full max-w-[520px] rounded-lg border border-line p-7 shadow-sm sm:p-10" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <h2 className="text-center text-2xl font-semibold">{createAccount ? 'Create Account' : 'Sign In'}</h2>
          <div className="mt-7 space-y-4">
            {createAccount && <input required placeholder="Full name" className="w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />}
            <input required type="email" placeholder="Email address" className="w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />
            <input required type="password" minLength="6" placeholder="Password" className="w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />
          </div>
          {!createAccount && <div className="mt-4 flex items-center justify-between text-xs text-[#777]"><label className="flex items-center gap-2"><input type="checkbox" className="accent-brand" /> Remember me</label><Link to="/forgot-password" className="hover:text-brand">Forgot password?</Link></div>}
          <PrimaryButton type="submit" className="mt-6 w-full">{createAccount ? 'Create Account' : 'Sign In'} <ArrowRight size={16} /></PrimaryButton>
          {submitted && <p role="status" className="mt-4 text-center text-sm text-brand">{createAccount ? 'Your account details are ready.' : 'Sign-in form submitted.'}</p>}
          <p className="mt-5 text-center text-sm text-[#777]">{createAccount ? 'Already have an account?' : 'Don’t have an account?'} <Link className="font-medium text-brand hover:text-brand-dark" to={createAccount ? '/sign-in' : '/create-account'}>{createAccount ? 'Sign In' : 'Create Account'}</Link></p>
        </form>
      </div>
    </PageFrame>
  );
}

export function AccountPage({ page = 'Dashboard' }) {
  const menu = [['Dashboard', '/dashboard'], ['Order History', '/orders'], ['Order Details', '/orders/details'], ['Settings', '/settings'], ['Sign Out', '/sign-in']];
  const descriptions = {
    Dashboard: 'Welcome back. Here is a quick overview of your Ecobazar account.',
    'Order History': 'Review your recent orders and check their current status.',
    'Order Details': 'Order #ECO-0001 · Placed on 20 May 2025 · Processing',
    Settings: 'Manage your personal information, email address, and password.',
  };
  return (
    <PageFrame title={page} breadcrumb={['Account', page]}>
      <div className={`${container} grid gap-7 py-10 md:grid-cols-[250px_1fr]`}>
        <aside className="h-fit rounded-lg border border-line p-4">
          <h2 className="px-3 pb-3 text-sm font-semibold">Navigation</h2>
          {menu.map(([label, to]) => <Link key={label} to={to} className={`block rounded px-3 py-3 text-sm transition-colors hover:bg-[#f1f8f1] hover:text-brand ${label === page ? 'bg-[#f1f8f1] font-medium text-brand' : 'text-[#666]'}`}>{label}</Link>)}
        </aside>
        <section className="rounded-lg border border-line p-6 sm:p-8">
          <h2 className="text-xl font-semibold">{page}</h2>
          <p className="mt-2 text-sm text-[#777]">{descriptions[page] || descriptions.Dashboard}</p>
          {page === 'Dashboard' ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-3">{[['Total Orders', '05'], ['Pending Orders', '01'], ['Completed Orders', '04']].map(([label, value]) => <div key={label} className="rounded-lg bg-[#f7faf7] p-5"><span className="text-xs text-[#777]">{label}</span><strong className="mt-2 block text-2xl text-brand">{value}</strong></div>)}</div>
          ) : page === 'Order History' ? (
            <div className="mt-6 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead className="border-b border-line text-xs text-[#777]"><tr>{['Order ID', 'Date', 'Total', 'Status', ''].map((cell) => <th key={cell} className="px-3 py-3 font-medium">{cell}</th>)}</tr></thead><tbody><tr className="border-b border-line"><td className="px-3 py-4">#ECO-0001</td><td className="px-3 py-4">20 May, 2025</td><td className="px-3 py-4">$45.00 (3 Products)</td><td className="px-3 py-4 text-[#ff8a00]">Processing</td><td className="px-3 py-4"><Link to="/orders/details" className="text-brand hover:underline">View</Link></td></tr></tbody></table></div>
          ) : page === 'Settings' ? <SettingsForm /> : <OrderDetails />}
        </section>
      </div>
    </PageFrame>
  );
}

function SettingsForm() {
  const [saved, setSaved] = useState(false);
  return <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); setSaved(true); }}><input defaultValue="Alex Morgan" aria-label="Full name" className="rounded border border-line px-4 py-3 text-sm" /><input defaultValue="alex@example.com" type="email" aria-label="Email address" className="rounded border border-line px-4 py-3 text-sm" /><input placeholder="New password" type="password" className="rounded border border-line px-4 py-3 text-sm" /><PrimaryButton type="submit">Save Changes <Check size={16} /></PrimaryButton>{saved && <p role="status" className="text-sm text-brand">Your settings have been saved.</p>}</form>;
}

function OrderDetails() {
  return <div className="mt-6 rounded-lg bg-[#f7faf7] p-5 text-sm"><p><strong>Order date:</strong> May 20, 2025</p><p className="mt-2"><strong>Payment:</strong> Cash on delivery</p><p className="mt-2"><strong>Shipping address:</strong> 123 Market Street, Chicago, IL</p><div className="mt-5 border-t border-line pt-4"><Link to="/orders" className="text-brand hover:underline">Back to order history</Link></div></div>;
}

export function FaqPage() {
  const questions = [
    ['What payment methods do you accept?', 'We accept major credit and debit cards, and cash on delivery where available.'],
    ['How long does delivery take?', 'Most orders are delivered within 1–3 business days. Delivery times can vary by location.'],
    ['Can I change or cancel my order?', 'Contact our support team as soon as possible and we will do our best to help.'],
    ['What is your return policy?', 'If there is a problem with your order, get in touch within 30 days and our team will help.'],
    ['How do I track my order?', 'Use the Track Order link and enter your order number and email address.'],
  ];
  return <PageFrame title="Frequently Asked Questions" breadcrumb={['FAQs']}><section className={`${container} max-w-4xl py-10`}><h2 className="text-center text-2xl font-semibold">Have a question? We’re here to help.</h2><div className="mt-7 space-y-3">{questions.map(([question, answer]) => <details key={question} className="group rounded-lg border border-line p-5 open:border-brand"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">{question}<ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" /></summary><p className="mt-4 text-sm leading-6 text-[#666]">{answer}</p></details>)}</div></section></PageFrame>;
}

export function CartPopupPage() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  return <PageFrame title="Shopping Cart" breadcrumb={['Shopping Cart']}><section className={`${container} flex justify-center py-12`}><div className="w-full max-w-lg rounded-xl border border-line bg-white p-6 shadow-lg"><div className="flex items-center justify-between border-b border-line pb-4"><h2 className="text-xl font-semibold">Shopping Cart ({items.length})</h2><Link to="/cart" className="text-sm text-brand hover:underline">View cart</Link></div>{items.length ? items.map((item) => <div key={item.id} className="flex items-center gap-4 border-b border-line py-4"><img src={`/images/${item.image}.webp`} alt={item.name} className="h-16 w-16 object-contain" /><div className="flex-1"><strong className="text-sm">{item.name}</strong><p className="mt-1 text-xs text-[#777]">Qty: {item.quantity}</p></div><strong className="text-sm">${(item.price * item.quantity).toFixed(2)}</strong></div>) : <p className="py-10 text-center text-sm text-[#777]">Your cart is empty.</p>}<div className="flex justify-between py-4 text-sm"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><Link to="/checkout" className="flex min-h-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white hover:bg-brand-dark">Go to Checkout <ArrowRight size={16} className="ml-2" /></Link></div></section></PageFrame>;
}

export function CheckoutPage() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [placed, setPlaced] = useState(false);
  return <PageFrame title="Checkout" breadcrumb={['Checkout']}><section className={`${container} grid gap-8 py-10 lg:grid-cols-[1.4fr_.8fr]`}><form className="space-y-5" onSubmit={(event) => { event.preventDefault(); setPlaced(true); }}><h2 className="text-xl font-semibold">Billing Information</h2><div className="grid gap-4 sm:grid-cols-2">{['First name', 'Last name', 'Email', 'Phone'].map((label) => <input key={label} required placeholder={label} type={label === 'Email' ? 'email' : 'text'} className="rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />)}</div><input required placeholder="Street address" className="w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" /><div className="grid gap-4 sm:grid-cols-3">{['Country / Region', 'State', 'ZIP Code'].map((label) => <input key={label} required placeholder={label} className="rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" />)}</div><label className="flex items-center gap-2 text-sm text-[#666]"><input type="checkbox" className="accent-brand" /> Ship to a different address</label><textarea placeholder="Order notes (optional)" rows="3" className="w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" /><PrimaryButton type="submit">Place Order <ArrowRight size={16} /></PrimaryButton>{placed && <p role="status" className="text-sm font-medium text-brand">Thank you. Your order details have been recorded.</p>}</form><aside className="h-fit rounded-lg border border-line p-6"><h2 className="text-lg font-semibold">Order Summary</h2>{items.length ? items.map((item) => <div key={item.id} className="flex justify-between gap-4 border-b border-line py-4 text-sm"><span>{item.name} <span className="text-[#777]">× {item.quantity}</span></span><strong>${(item.price * item.quantity).toFixed(2)}</strong></div>) : <p className="py-5 text-sm text-[#777]">Your cart is empty.</p>}<div className="flex justify-between py-4 text-sm"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><div className="flex justify-between border-t border-line py-4 text-base font-semibold"><span>Total</span><strong>${total.toFixed(2)}</strong></div></aside></section></PageFrame>;
}

export function NewsletterPopupPage() {
  const [done, setDone] = useState(false);
  return <PageFrame title="Newsletter" breadcrumb={['Special Offer']}><section className={`${container} flex min-h-[55vh] items-center justify-center py-12`}><div className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-[#f2f7f1] p-8 text-center sm:p-14"><Link to="/" className="absolute right-4 top-4 rounded-full p-2 text-[#777] hover:bg-white hover:text-brand" aria-label="Close newsletter"><span className="text-xl">×</span></Link><p className="text-xs font-semibold uppercase tracking-[.2em] text-brand">Ecobazar Newsletter</p><h2 className="mt-3 text-3xl font-semibold">Stay in the loop</h2><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#666]">Get fresh offers, seasonal picks, and new arrivals delivered straight to your inbox.</p><form className="mx-auto mt-6 flex max-w-lg overflow-hidden rounded-full bg-white" onSubmit={(event) => { event.preventDefault(); setDone(true); }}><input required type="email" placeholder="Your email address" className="min-w-0 flex-1 px-5 text-sm outline-none" /><PrimaryButton type="submit">Subscribe</PrimaryButton></form>{done && <p role="status" className="mt-4 text-sm text-brand">You are on the list. Thanks!</p>}</div></section></PageFrame>;
}

export function TrackOrderPage() {
  const [submitted, setSubmitted] = useState(false);
  return <PageFrame title="Track Order" breadcrumb={['Track Order']}><section className={`${container} flex justify-center py-12`}><form className="w-full max-w-xl rounded-lg border border-line p-7" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-[#edf7ee] text-brand"><Truck size={27} /></div><h2 className="text-2xl font-semibold">Track your order</h2><p className="mt-2 text-sm text-[#777]">Enter your order number and email address to check your order status.</p><input required placeholder="Order number" className="mt-6 w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" /><input required type="email" placeholder="Email address" className="mt-4 w-full rounded border border-line px-4 py-3 text-sm outline-none focus:border-brand" /><PrimaryButton type="submit" className="mt-5">Track Order <ArrowRight size={16} /></PrimaryButton>{submitted && <p role="status" className="mt-4 text-sm text-brand">We couldn’t find an order matching those details.</p>}</form></section></PageFrame>;
}

export function WishlistPage() {
  return <PageFrame title="Wishlist" breadcrumb={['Wishlist']}><section className={`${container} flex min-h-[40vh] flex-col items-center justify-center py-12 text-center`}><div className="grid h-16 w-16 place-items-center rounded-full bg-[#edf7ee] text-brand">♡</div><h2 className="mt-5 text-2xl font-semibold">Your wishlist is empty</h2><p className="mt-2 text-sm text-[#777]">Save your favorite products and they’ll show up here.</p><Link to="/shop" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Explore Products <ArrowRight size={16} /></Link></section></PageFrame>;
}

export function LegalPage({ title = 'Terms & Conditions' }) {
  return <PageFrame title={title} breadcrumb={[title]}><article className={`${container} max-w-4xl space-y-5 py-10 text-sm leading-7 text-[#666]`}><h2 className="text-xl font-semibold text-ink">Welcome to Ecobazar</h2><p>These terms explain the basic conditions for using the Ecobazar website and shopping services. By using this site, you agree to use it responsibly and provide accurate information when placing an order.</p><h3 className="text-lg font-semibold text-ink">Orders and availability</h3><p>Product availability and prices may change. We will contact you if an item in your order becomes unavailable or needs a substitution.</p><h3 className="text-lg font-semibold text-ink">Privacy and support</h3><p>We use the details you provide to fulfill orders and respond to questions. If you need assistance, please visit our <Link to="/contact" className="text-brand hover:underline">Contact Us</Link> page.</p></article></PageFrame>;
}

export function NotFoundPage() {
  return <PageFrame title="404 Error" breadcrumb={['Page Not Found']}><section className={`${container} flex min-h-[52vh] flex-col items-center justify-center py-10 text-center`}><span className="text-[110px] font-bold leading-none tracking-tight text-brand/20 sm:text-[160px]">404</span><h2 className="-mt-2 text-2xl font-semibold">Oops! Page not found</h2><p className="mt-2 max-w-md text-sm leading-6 text-[#777]">The page you’re looking for doesn’t exist or has moved. Let’s get you back to something fresh.</p><Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"><ArrowLeft size={16} /> Back to Home</Link></section></PageFrame>;
}

export function SearchResultsPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('query') || '';
  const filtered = PRODUCTS.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()));
  return <PageFrame title="Search" breadcrumb={['Search']}><section className={`${container} py-10`}><label className="mx-auto mb-7 flex max-w-xl items-center gap-3 rounded-full border border-line px-5 py-3 focus-within:border-brand"><Search size={18} className="text-[#777]" /><input value={query} onChange={(event) => setParams(event.target.value ? { query: event.target.value } : {})} placeholder="Search products..." className="w-full text-sm outline-none" /></label><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div>{!filtered.length && <p className="text-center text-sm text-[#777]">No products found.</p>}</section></PageFrame>;
}
