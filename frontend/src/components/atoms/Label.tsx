import type { LabelHTMLAttributes, ReactNode } from 'react';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export function Label({ children, className = '', ...props }: LabelProps) {
  return (
    <label className={`block text-xs font-semibold text-[#001048] uppercase tracking-wide mb-2 ${className}`} {...props}>
      {children}
    </label>
  );
}
