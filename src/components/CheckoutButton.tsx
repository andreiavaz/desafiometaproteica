import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { buildCheckoutUrl } from '../config/productConfig';
import { trackInitiateCheckout } from '../utils/tracking';

interface CheckoutButtonProps {
  label: string;
  variant?: 'primary' | 'rose' | 'olive';
  size?: 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  showArrow?: boolean;
  icon?: ReactNode;
}

export function CheckoutButton({
  label,
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  className = '',
  showArrow = true,
  icon,
}: CheckoutButtonProps) {
  const href = buildCheckoutUrl();

  const variantClasses = {
    primary:
      'bg-[#32123F] text-[#F5EFE4] hover:bg-[#471B59] shadow-sm shadow-[#32123F]/20 focus-visible:ring-[#32123F]',
    rose:
      'bg-[#DF82A0] text-[#32123F] hover:bg-[#E895B0] shadow-sm shadow-black/15 focus-visible:ring-[#DF82A0]',
    olive:
      'bg-[#929C49] text-[#FFFFFF] hover:bg-[#7D863C] shadow-sm shadow-black/15 focus-visible:ring-[#929C49]',
  }[variant];

  const sizeClasses =
    size === 'lg'
      ? 'px-6 sm:px-8 py-4 text-xs sm:text-sm tracking-[0.05em]'
      : 'px-4 py-2.5 text-xs tracking-[0.04em]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackInitiateCheckout}
      className={`inline-flex items-center justify-center gap-2.5 rounded-2xl font-bold uppercase leading-snug text-center transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE4] min-h-[48px] ${variantClasses} ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {icon}
      <span>{label}</span>
      {showArrow && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
