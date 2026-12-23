import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SectionHeading({ title, action = 'View All', to = '/shop', className = '' }) {
  return (
    <div className={`mb-7 flex items-end justify-between gap-4 ${className}`}>
      <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">{title}</h2>
      <Link to={to} className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-medium text-brand transition-colors hover:text-brand-dark">
        {action}<ArrowRight size={17} />
      </Link>
    </div>
  );
}
