import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: ReactNode;
  loading?: boolean;
}

export function Button({ variant = 'primary', children, loading, className = '', ...props }: ButtonProps) {
  const baseClasses = 'px-8 py-3 rounded-full font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#F09828] text-white hover:bg-[#d8861f] shadow-md hover:shadow-lg',
    secondary: 'bg-white text-[#001048] border border-[#E5E7EB] hover:bg-gray-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      disabled={loading}
      {...props}
    >
      {loading ? 'Cargando...' : children}
    </button>
  );
}
