import { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice.js';

export default function ProductCard({ product, onAdd }) {
  const [saved, setSaved] = useState(false);
  const dispatch = useDispatch();

  return (
    <article className="group relative overflow-hidden border border-line bg-white transition duration-200 hover:border-brand hover:shadow-[0_0_16px_rgba(32,181,38,0.16)]">
      {product.oldPrice && (
        <span className="absolute left-3 top-3 z-10 rounded-sm bg-[#ea4b48] px-2.5 py-1 text-xs font-medium text-white">
          Sale 50%
        </span>
      )}
      <button
        type="button"
        onClick={() => setSaved((value) => !value)}
        className={`absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-[#666] opacity-100 shadow-sm transition hover:bg-brand hover:text-white sm:opacity-0 sm:group-hover:opacity-100 ${saved ? 'text-red-500 sm:opacity-100' : ''}`}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      >
        <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
      </button>
      <Link to={`/product/${product.id}`} className="block overflow-hidden" aria-label={`View ${product.name}`}>
        <div className="grid h-[190px] place-items-center overflow-hidden p-3 sm:h-[236px]">
          <img
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            src={`/images/${product.image}.webp`}
            alt={product.name}
            loading="lazy"
          />
        </div>
      </Link>
      <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-3.5 sm:px-4">
        <Link to={`/product/${product.id}`} className="min-w-0 transition-colors hover:text-brand">
          <span className="block truncate text-xs text-[#777]">{product.category}</span>
          <span className="mt-1 block truncate text-sm font-medium text-ink">{product.name}</span>
          <span className="mt-1 block text-sm font-semibold text-ink">
            ${product.price.toFixed(2)}
            {product.oldPrice && <del className="ml-1.5 text-xs font-normal text-[#999]">${product.oldPrice.toFixed(2)}</del>}
          </span>
        </Link>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-[#ff8a00]" aria-label={`${product.rating} out of 5 stars`}>
            <Star size={13} fill="currentColor" /> {product.rating}
          </span>
          <button
            type="button"
            onClick={() => (onAdd ? onAdd(product) : dispatch(addToCart(product)))}
            className="grid h-10 w-10 place-items-center rounded-full bg-[#f2f2f2] text-ink transition-colors hover:bg-brand hover:text-white"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
