import { useEffect, useState } from 'react';
import { Heart, MapPin, Menu, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount, selectCartTotal } from '../../features/cart/cartSlice.js';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Pages', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function StoreHeader({ searchValue = '', onSearchChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchValue);
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);
  const navigate = useNavigate();

  useEffect(() => setLocalSearch(searchValue), [searchValue]);

  return (
    <header className="relative z-30 bg-white">
      <div className="border-b border-line bg-[#f2f2f2] text-xs text-[#666]">
        <div className="mx-auto flex min-h-10 max-w-[1320px] items-center justify-between px-4">
          <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> Store Location: Lincoln- 344, Illinois, Chicago, USA</span>
          <div className="flex items-center gap-5">
            <button type="button" className="transition-colors hover:text-brand">Eng⌄</button>
            <button type="button" className="transition-colors hover:text-brand">USD⌄</button>
            <span className="hidden text-line sm:block">|</span>
            <div className="hidden items-center gap-2 sm:flex">
              <Link className="transition-colors hover:text-brand" to="/sign-in">Sign In</Link>
              <span>/</span>
              <Link className="transition-colors hover:text-brand" to="/create-account">Sign Up</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-5 px-4 py-5">
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink transition-colors hover:border-brand hover:text-brand md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Link className="flex shrink-0 items-center gap-2 text-[26px] font-semibold tracking-tight text-ink" to="/" aria-label="Ecobazar home">
          <span className="grid h-9 w-9 place-items-center rounded-[12px_12px_12px_4px] bg-brand text-[27px] leading-none text-white">e</span>
          <span>Ecobazar</span>
        </Link>

        <form
          className="hidden h-11 max-w-[500px] flex-1 items-center overflow-hidden rounded-md border border-line sm:flex"
          onSubmit={(event) => {
            event.preventDefault();
            if (onSearchChange) window.location.hash = 'products';
            else navigate(`/search?query=${encodeURIComponent(localSearch)}`);
          }}
          role="search"
        >
          <Search className="ml-4 shrink-0 text-ink" size={18} />
          <input
            className="h-full min-w-0 flex-1 px-3 text-sm outline-none placeholder:text-[#999]"
            type="search"
            placeholder="Search"
            value={onSearchChange ? searchValue : localSearch}
            onChange={(event) => {
              const { value } = event.target;
              if (onSearchChange) onSearchChange(value);
              else setLocalSearch(value);
            }}
            aria-label="Search products"
          />
          <button type="submit" className="h-full bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Search</button>
        </form>

        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <Link to="/wishlist" className="hidden text-ink transition-colors hover:text-brand sm:block" aria-label="Wishlist">
            <Heart size={25} strokeWidth={1.6} />
          </Link>
          <span className="hidden h-8 border-l border-line sm:block" />
          <Link to="/cart" className="flex items-center gap-2 text-ink transition-colors hover:text-brand" aria-label={`Shopping cart, ${cartCount} items`}>
            <span className="relative">
              <ShoppingBag size={26} strokeWidth={1.6} />
              <span className="absolute -right-2 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full border border-white bg-brand px-1 text-[10px] font-semibold text-white">{cartCount}</span>
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-[11px] text-[#666]">Shopping cart:</span>
              <strong className="block text-sm font-medium">${cartTotal.toFixed(2)}</strong>
            </span>
          </Link>
        </div>
      </div>

      <nav className="hidden bg-[#333] text-sm font-medium text-white md:block" aria-label="Main navigation">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4">
          <div className="flex items-center gap-8">
            {navigation.map(({ label, to }) => (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `border-b-2 py-4 transition-colors hover:border-brand hover:text-white ${isActive ? 'border-brand text-white' : 'border-transparent text-white/70'}`}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <a className="inline-flex items-center gap-2 py-4 text-white transition-colors hover:text-brand" href="tel:+12195550114">
            <Phone size={17} /> (219) 555-0114
          </a>
        </div>
      </nav>
      {menuOpen && (
        <nav className="absolute left-0 right-0 top-full border-t border-line bg-white px-4 py-3 shadow-lg md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-[1320px] flex-col">
            {navigation.map(({ label, to }) => (
              <NavLink key={label} to={to} onClick={() => setMenuOpen(false)} className="border-b border-line py-3 text-sm font-medium text-ink transition-colors hover:text-brand">
                {label}
              </NavLink>
            ))}
            <Link to="/sign-in" onClick={() => setMenuOpen(false)} className="py-3 text-sm text-ink transition-colors hover:text-brand">Sign In / Sign Up</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
