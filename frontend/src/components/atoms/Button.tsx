import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'product';
  children: ReactNode;
  loading?: boolean;
}

export function Button({ variant = 'primary', children, loading, className = '', ...props }: ButtonProps) {
  const baseClasses = 'px-8 py-3 rounded-full font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#F09828] text-white hover:bg-[#d8861f] shadow-md hover:shadow-lg',
    secondary: 'bg-white text-[#001048] border border-[#E5E7EB] hover:bg-gray-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    product: `${loading ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} text-white shadow-md hover:shadow-lg`,
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
