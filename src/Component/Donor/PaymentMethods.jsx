import { Link } from 'react-router-dom'
import { FiCreditCard } from 'react-icons/fi'
import { LuLandmark, LuQrCode, LuWallet } from 'react-icons/lu'
import SectionHeading from './SectionHeading'

// 1. SAHI (VALID) URL YAHAN HAI
// Agar aap apni local image use karna chahte hain toh isko aise likhein: const BG_IMAGE = '/images/donor/donation-bg.jpg'
const BG_IMAGE = 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop'

const methods = [
  { key: 'card', icon: FiCreditCard, title: 'Credit Card', text: 'Make fast and secure payments using your credit card online.' },
  { key: 'bank', icon: LuLandmark, title: 'Bank Transfer', text: 'Easily transfer funds directly from your trusted bank account.' },
  { key: 'qr', icon: LuQrCode, title: 'QR Code', text: 'Quickly scan a QR code to complete safe payments.' },
  { key: 'wallet', icon: LuWallet, title: 'Digital Wallet', text: 'Pay conveniently with PayPal, Apple Pay, or Google Pay services.' },
]

export default function PaymentMethods() {
  return (
    <section className="relative isolate overflow-hidden py-16 md:py-20 bg-[#a82552]">
      
      {/* 1. BACKGROUND IMAGE */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{ backgroundImage: `url("${BG_IMAGE}")` }}
      />
      
      {/* 2. OVERLAY (Gradient use kiya hai taake image bhi dikhe aur text bhi clear ho) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#a82552]/70 to-[#a82552]/90" />

      <div className="wrap relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
            Choose a Payment Method
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map(({ key, icon: Icon, title, text }, i) => (
            <div key={key} data-aos="fade-up" data-aos-delay={i * 100}>
              
              {/* Card Design */}
              <div className="group flex h-full flex-col items-center rounded-2xl bg-white px-6 py-8 text-center shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl">
                
                <Icon size={36} className="text-[#a82552] transition-transform duration-300 group-hover:scale-110" />
                
                <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
                
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {text}
                </p>
                
                <div className="mt-auto pt-6 w-full flex justify-center">
                  <Link
                    to={`/donate?method=${key}`}
                    className="inline-block rounded-md bg-[#a82552] px-8 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#8b1538]"
                  >
                    Donate
                  </Link>
                </div>

              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}