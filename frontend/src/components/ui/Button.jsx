import React from 'react';
import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-coral text-white hover:bg-coral-dark',
  secondary: 'bg-ocean text-white hover:bg-ocean-light',
  outline: 'border-2 border-ocean text-ocean hover:bg-ocean hover:text-white',
  ghost: 'text-ocean hover:bg-ocean/10',
};

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-body font-semibold text-sm transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
