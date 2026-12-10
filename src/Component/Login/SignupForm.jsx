import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    // Section background aur padding (Login form ki tarah compact)
    <section className="bg-[#801C3B] flex items-center justify-center py-12 pt-24 px-4 sm:px-6 lg:px-8 font-sans min-h-screen">
      
      {/* Form Card: Width same rakhi hai (max-w-[800px]) */}
      <div className="w-full max-w-[800px] bg-white rounded-xl shadow-2xl overflow-hidden">
        
        {/* Top Header (Light Pink) */}
        <div className="bg-[#F4E8EC] py-5 text-center border-b border-gray-100">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0F172A] tracking-wide">
            Create Hope Today
          </h2>
        </div>

        {/* Form Area */}
        <div className="p-6 md:p-8">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            
            {/* 1. Full Name Field */}
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="block text-sm md:text-base font-semibold text-[#0F172A]">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User size={20} className="text-[#801C3B]" />
                </div>
                <input
                  type="text"
                  id="fullName"
                  placeholder="Enter your full name"
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-300 rounded-md text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#801C3B]/20 focus:border-[#801C3B] transition-colors"
                />
              </div>
            </div>

            {/* 2. Email Address Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm md:text-base font-semibold text-[#0F172A]">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail size={20} className="text-[#801C3B]" />
                </div>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-300 rounded-md text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#801C3B]/20 focus:border-[#801C3B] transition-colors"
                />
              </div>
            </div>

            {/* 3. Password Field */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm md:text-base font-semibold text-[#0F172A]">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock size={20} className="text-[#801C3B]" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-2.5 bg-white border border-gray-300 rounded-md text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#801C3B]/20 focus:border-[#801C3B] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#801C3B] focus:outline-none"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* 4. Confirm Password Field */}
            <div className="space-y-1.5">
              <label htmlFor="confirmPassword" className="block text-sm md:text-base font-semibold text-[#0F172A]">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock size={20} className="text-[#801C3B]" />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  placeholder="Confirm your password"
                  className="w-full pl-11 pr-12 py-2.5 bg-white border border-gray-300 rounded-md text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#801C3B]/20 focus:border-[#801C3B] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-[#801C3B] focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-[#801C3B] hover:bg-[#6b1732] text-white font-bold py-3 rounded-md shadow-md transition-colors duration-300 text-base md:text-lg mt-6"
            >
              Sign Up
            </button>
          </form>

          {/* Bottom Login Text */}
          <div className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#0F172A] hover:text-[#801C3B] transition-colors">
              Login
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}