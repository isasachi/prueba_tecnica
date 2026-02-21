import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpeg';

interface AuthFormLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
  wide?: boolean;
}

export function AuthFormLayout({ 
  title, 
  subtitle, 
  children, 
  footerText, 
  footerLink, 
  footerLinkText,
  wide = false 
}: AuthFormLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F0F0F0] flex items-center justify-center p-4">
      <div className={`w-full ${wide ? 'max-w-4xl' : 'max-w-md'} bg-white rounded-3xl shadow-lg p-8 md:p-12`}>
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Logo" className="h-16 w-auto object-contain" />
        </div>
        <h1 className="text-2xl font-bold text-[#001048] text-center mb-2">{title}</h1>
        {subtitle && (
          <p className="text-[#6B7280] text-center mb-8">{subtitle}</p>
        )}
        {children}
        <p className="mt-6 text-center text-[#6B7280]">
          {footerText}{' '}
          <Link to={footerLink} className="text-[#F09828] hover:underline font-semibold">
            {footerLinkText}
          </Link>
        </p>
      </div>
    </div>
  );
}
