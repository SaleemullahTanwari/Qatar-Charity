
import { useEffect, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  Heart,
  HeartHandshake,
  Users,
  FileText,
  BarChart3,
  Database,
  Settings,
  Bell,
  Menu,
  X,
} from 'lucide-react';

const menuItems = [
  { key: 'overview', path: '/dashboard', icon: Home },
  { key: 'donations', path: '/dashboard/donations', icon: Heart },
  { key: 'donors', path: '/dashboard/donors', icon: HeartHandshake },
  { key: 'charities', path: '/dashboard/charities', icon: Users },
  { key: 'campaigns', path: '/dashboard/campaigns', icon: FileText },
  { key: 'authority', path: '/dashboard/authority', icon: BarChart3 },
  { key: 'beneficiaries', path: '/dashboard/beneficiaries', icon: Database },
  { key: 'reports', path: '/dashboard/reports', icon: FileText },
  { key: 'settings', path: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout() {
  const { t, i18n } = useTranslation('dashboard');
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile drawer
  const activeLanguage = (i18n.resolvedLanguage || i18n.language).split('-')[0];
  const isRtl = activeLanguage === 'ur';
  const nextLanguage = activeLanguage === 'ur' ? 'en' : 'ur';
  const nextLanguageLabel = nextLanguage === 'en' ? 'englishShort' : 'urduShort';

  useEffect(() => {
    if (!sidebarOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [sidebarOpen]);

  return (
    <div className="flex min-h-dvh bg-[#F3F0ED] font-sans">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-30 flex w-64 max-w-[calc(100vw-2rem)] flex-col bg-[#762F35] text-white transition-transform duration-200 rtl:left-auto rtl:right-0 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : isRtl ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:h-20 sm:px-6">
          <h1 className="text-xl font-bold tracking-wide sm:text-2xl">{t('title')}</h1>
          <button
            className="flex h-10 w-10 items-center justify-center text-white/80 hover:text-white lg:hidden"
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label={t('closeMenu')}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.key}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-base transition-colors duration-200 ${
                  isActive
                    ? 'bg-white text-[#762F35] font-medium'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={22} strokeWidth={1.6} />
                {t(`navigation.${item.key}`)}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 lg:ml-64 rtl:lg:ml-0 rtl:lg:mr-64 flex min-h-dvh min-w-0 flex-col">
        {/* HEADER */}
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between bg-white px-4 shadow-sm sm:h-20 sm:px-5 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              className="flex h-10 w-10 shrink-0 items-center justify-center text-[#4A3A31] lg:hidden"
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-expanded={sidebarOpen}
              aria-controls="dashboard-sidebar"
              aria-label={t('openMenu')}
            >
              <Menu size={24} />
            </button>
            <h2 className="truncate text-lg font-semibold text-[#4A3A31] sm:text-xl md:text-2xl">
              <Link to="/" className="cursor-pointer transition-colors duration-200 hover:text-[#762F35]">
                {t('title')}
              </Link>
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4 md:gap-6">
            <button
              type="button"
              onClick={() => i18n.changeLanguage(nextLanguage)}
              aria-label={nextLanguage === 'ur' ? 'Switch to Urdu' : 'Switch to English'}
              className="lang-btn inline-flex h-10 min-w-[64px] items-center justify-center rounded-lg border border-slate-800 px-4 py-0 leading-none font-semibold text-slate-800 transition hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-[#8B1538] focus-visible:ring-offset-2 lg:h-9"
            >
              <span
                lang={nextLanguage}
                className={`lang-btn-label block leading-none ${
                  nextLanguage === 'ur' ? 'lang-btn-label-ur' : 'lang-btn-label-en'
                }`}
              >
                {t(nextLanguageLabel)}
              </span>
            </button>

            <button
              className="relative flex h-10 w-10 shrink-0 items-center justify-center text-[#762F35] transition hover:opacity-80 lg:inline-block lg:h-auto lg:w-auto"
              type="button"
              aria-label={t('notifications')}
            >
              <Bell size={24} strokeWidth={1.6} />
              <span className="absolute -top-0.5 right-0 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#762F35] text-sm font-bold text-white sm:h-10 sm:w-10 sm:text-base">
              A
            </div>
          </div>
        </header>

        {/* Baqi pages yahan render hote hain (Overview, Donations, Settings) */}
        <main className="min-w-0 flex-1 p-4 sm:p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}