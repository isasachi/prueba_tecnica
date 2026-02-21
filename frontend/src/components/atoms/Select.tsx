import type { SelectHTMLAttributes } from 'react';
import { forwardRef } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  options?: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ error, options = [], className = '', children, ...props }, ref) => {
  return (
    <div className="w-full">
      <select
        ref={ref}
        className={`w-full px-4 py-3 bg-[#F8F8F8] border border-[#E5E7EB] rounded-full focus:outline-none focus:border-[#F09828] focus:ring-1 focus:ring-[#F09828] transition-colors appearance-none cursor-pointer ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''
        } ${className}`}
        {...props}
      >
        {children}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-xs mt-1 ml-2">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';
