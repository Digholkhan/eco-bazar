import { Link, Route, Routes } from 'react-router-dom';
import CartPage from './pages/CartPage.jsx';
import EmailVerify from './pages/EmailVerify.jsx';
import HomePage from './pages/HomePage.jsx';
import {
  AboutPage,
  AccountPage,
  AuthPage,
  BlogPage,
  BlogPostPage,
  CartPopupPage,
  CheckoutPage,
  ContactPage,
  FaqPage,
  LegalPage,
  NewsletterPopupPage,
  NotFoundPage,
  ProductPage,
  SearchResultsPage,
  ShopPage,
  TrackOrderPage,
  WishlistPage,
} from './pages/StorePages.jsx';

const screens = [
  ['Homepage', '/'], ['Shop', '/shop'], ['Product Details', '/product'], ['Shopping Cart', '/cart'],
  ['Checkout', '/checkout'], ['Blog', '/blog'], ['About Us', '/about'], ['Contact Us', '/contact'],
  ['Sign In', '/sign-in'], ['Create Account', '/create-account'], ['Dashboard', '/dashboard'],
  ['Order History', '/orders'], ['Order Details', '/orders/details'], ['Settings', '/settings'],
  ['FAQs', '/faqs'], ['Track Order', '/track-order'],
];

function ScreenIndex() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <h1 className="text-3xl font-semibold">Ecobazar Pages</h1>
      <p className="mt-2 text-sm text-[#777]">Browse the React pages currently available in the storefront.</p>
      <ul className="mt-7 grid gap-2 sm:grid-cols-2">
        {screens.map(([label, path]) => <li key={path}><Link className="block rounded border border-line px-4 py-3 text-sm transition-colors hover:border-brand hover:text-brand" to={path}>{label}</Link></li>)}
      </ul>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/design/homepage" element={<HomePage />} />
      <Route path="/home-box-layout" element={<HomePage />} />
      <Route path="/home-3" element={<HomePage />} />
      <Route path="/home-4" element={<HomePage />} />
      <Route path="/home-5" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/shop-2" element={<ShopPage />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/product/:productId" element={<ProductPage />} />
      <Route path="/product-quick-view" element={<ProductPage />} />
      <Route path="/product/additional-info" element={<ProductPage tab="Additional Information" />} />
      <Route path="/product/feedback" element={<ProductPage tab="Customer Feedback" />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/design/cart" element={<CartPage />} />
      <Route path="/cart-popup" element={<CartPopupPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/post" element={<BlogPostPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/sign-in" element={<AuthPage />} />
      <Route path="/create-account" element={<AuthPage createAccount />} />
      <Route path="/forgot-password" element={<AuthPage />} />
      <Route path="/dashboard" element={<AccountPage />} />
      <Route path="/orders" element={<AccountPage page="Order History" />} />
      <Route path="/orders/details" element={<AccountPage page="Order Details" />} />
      <Route path="/settings" element={<AccountPage page="Settings" />} />
      <Route path="/faqs" element={<FaqPage />} />
      <Route path="/newsletter-popup" element={<NewsletterPopupPage />} />
      <Route path="/frame-14" element={<TrackOrderPage />} />
      <Route path="/track-order" element={<TrackOrderPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/terms" element={<LegalPage />} />
      <Route path="/privacy" element={<LegalPage title="Privacy Policy" />} />
      <Route path="/search" element={<SearchResultsPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/screens" element={<ScreenIndex />} />
      <Route path="/token/:token" element={<EmailVerify />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
