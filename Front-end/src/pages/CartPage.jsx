import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import StoreHeader from '../components/layout/StoreHeader.jsx';
import { NewsletterSection, StoreFooter } from '../components/sections/StoreSections.jsx';
import { changeQuantity, removeFromCart, selectCartItems, selectCartTotal } from '../features/cart/cartSlice.js';

const container = 'mx-auto max-w-[1320px] px-4';

export default function CartPage() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const shipping = total === 0 || total >= 50 ? 0 : 5;

  return (
    <div className="min-h-screen bg-white text-ink">
      <StoreHeader />
      <div className="bg-[#f2f2f2]">
        <div className={`${container} flex min-h-20 items-center justify-between`}>
          <h1 className="text-2xl font-semibold sm:text-3xl">Shopping Cart</h1>
          <nav className="flex items-center gap-2 text-xs text-[#777]"><Link to="/" className="hover:text-brand">Home</Link><span>›</span><span>Shopping Cart</span></nav>
        </div>
      </div>
      <main className={`${container} min-h-[48vh] py-10 sm:py-14`}>
        {items.length === 0 ? (
          <div className="mx-auto flex max-w-xl flex-col items-center rounded-xl border border-line px-6 py-14 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-[#edf7ee] text-brand"><ShoppingBag size={28} /></span>
            <h2 className="mt-5 text-xl font-semibold">Your shopping cart is empty</h2>
            <p className="mt-2 text-sm text-[#777]">Add a few fresh picks and they’ll be waiting here.</p>
            <Link to="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Start Shopping <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <>
            <h2 className="mb-6 text-2xl font-semibold">Your Cart</h2>
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
              <div className="overflow-x-auto">
                <div className="min-w-[670px]">
                  <div className="grid grid-cols-[1fr_100px_140px_110px_32px] gap-3 border-b border-line px-3 py-3 text-xs font-medium uppercase text-[#777]">
                    <span>Product</span><span>Price</span><span>Quantity</span><span>Subtotal</span><span />
                  </div>
                  {items.map((item) => (
                    <article key={item.id} className="grid min-h-[104px] grid-cols-[1fr_100px_140px_110px_32px] items-center gap-3 border-b border-line px-3 py-3 text-sm">
                      <div className="flex items-center gap-3">
                        <img src={`/images/${item.image}.webp`} alt={item.name} className="h-[72px] w-[72px] object-contain" />
                        <div><h3 className="font-medium">{item.name}</h3><p className="mt-1 text-xs text-[#777]">{item.unit}</p></div>
                      </div>
                      <span className="text-[#666]">${item.price.toFixed(2)}</span>
                      <div className="flex h-9 w-[104px] items-center justify-between rounded-full border border-line px-2">
                        <button type="button" className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-[#edf7ee] hover:text-brand" onClick={() => dispatch(changeQuantity({ id: item.id, quantity: item.quantity - 1 }))} aria-label={`Decrease ${item.name} quantity`}><Minus size={13} /></button>
                        <span>{item.quantity}</span>
                        <button type="button" className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-[#edf7ee] hover:text-brand" onClick={() => dispatch(changeQuantity({ id: item.id, quantity: item.quantity + 1 }))} aria-label={`Increase ${item.name} quantity`}><Plus size={13} /></button>
                      </div>
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                      <button type="button" onClick={() => dispatch(removeFromCart(item.id))} className="grid h-8 w-8 place-items-center rounded-full text-[#999] transition-colors hover:bg-red-50 hover:text-red-500" aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button>
                    </article>
                  ))}
                </div>
              </div>
              <aside className="rounded-lg border border-line p-6">
                <h2 className="text-lg font-semibold">Cart Total</h2>
                <div className="mt-4 flex justify-between border-b border-line py-3 text-sm text-[#666]"><span>Subtotal</span><strong className="text-ink">${total.toFixed(2)}</strong></div>
                <div className="flex justify-between border-b border-line py-3 text-sm text-[#666]"><span>Shipping</span><strong className="text-ink">{shipping ? '$5.00' : 'Free'}</strong></div>
                {shipping > 0 && <p className="mt-2 text-xs text-[#777]">Free shipping on orders over $50.</p>}
                <div className="flex justify-between py-4 text-base font-semibold"><span>Total</span><strong>${(total + shipping).toFixed(2)}</strong></div>
                <Link to="/checkout" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Proceed to Checkout <ArrowRight size={16} /></Link>
              </aside>
            </div>
            <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-dark"><ArrowLeft size={16} /> Return to Shop</Link>
          </>
        )}
      </main>
      <NewsletterSection />
      <StoreFooter />
    </div>
  );
}
