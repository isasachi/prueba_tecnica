import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ error, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      <input
        ref={ref}
        className={`w-full px-4 py-3 bg-[#F8F8F8] border border-[#E5E7EB] rounded-full focus:outline-none focus:border-[#F09828] focus:ring-1 focus:ring-[#F09828] transition-colors placeholder:text-gray-400 ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''
        } ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1 ml-2">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
