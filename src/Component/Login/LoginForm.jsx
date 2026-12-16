import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LoginForm() {
  const { t } = useTranslation()
  const [showPassword, setShowPassword] = useState(false);

  return (
    // 1. min-h-screen hata diya hai taake height full screen na le
    // 2. py-12 aur pt-24 kiya hai taake top aur bottom ka space kam ho
    <section className="bg-[#801C3B] flex items-center justify-center py-13 pt-27 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Card Container: Width 'max-w-[800px]' hai */}
      <div className="w-full max-w-[800px] bg-white rounded-xl shadow-2xl overflow-hidden">
        
        {/* Header: py-8 se kam kar ke py-5 kiya hai */}
        <div className="bg-[#F4E8EC] py-5 text-center border-b border-gray-100">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0F172A] tracking-wide">
            {t('auth.loginTitle')}
          </h2>
        </div>

        {/* Form Area: padding p-8 md:p-12 se kam kar ke p-6 md:p-8 ki hai */}
        <div className="p-6 md:p-8">
          {/* space-y-6 se kam kar ke space-y-4 kiya hai taake inputs paas aayein */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm md:text-base font-semibold text-[#0F172A]">
                {t('auth.email')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-3.5">
                  <Mail size={20} className="text-[#801C3B]" />
                </div>
                <input
                  type="email"
                  id="email"
                  placeholder={t('auth.emailPlaceholder')}
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-300 rounded-md text-base text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#801C3B]/20 focus:border-[#801C3B] transition-colors rtl:pl-4 rtl:pr-11"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm md:text-base font-semibold text-[#0F172A]">
                {t('auth.password')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-3.5">
                  <Lock size={20} className="text-[#801C3B]" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder={t('auth.passwordPlaceholder')}
                  className="w-full pl-11 pr-12 py-2.5 bg-white border border-gray-300 rounded-md text-base text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#801C3B]/20 focus:border-[#801C3B] transition-colors rtl:pl-12 rtl:pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#801C3B] focus:outline-none rtl:right-auto rtl:left-0 rtl:pr-0 rtl:pl-3.5"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end pt-1">
              <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-[#801C3B] transition-colors">
                {t('auth.forgotPassword')}
              </Link>
            </div>

            {/* Login Button: py-3.5 se kam kar ke py-3 kiya hai */}
            <button
              type="submit"
              className="w-full bg-[#801C3B] hover:bg-[#6b1732] text-white font-bold py-3 rounded-md shadow-md transition-colors duration-300 text-base md:text-lg mt-2"
            >
              {t('auth.login')}
            </button>
          </form>

          {/* Bottom Sign Up Text */}
          <div className="mt-6 text-center text-sm text-slate-600">
            {t('auth.noAccount')}{' '}
            <Link to="/signup" className="font-bold text-[#0F172A] hover:text-[#801C3B] transition-colors">
              {t('auth.signUp')}
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}