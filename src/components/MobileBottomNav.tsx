import React from 'react';
import { ClipboardList, Home, Pill, ShoppingBag, User } from 'lucide-react';
import type { PageRoute, UserProfile } from '../types/academy.ts';

interface MobileBottomNavProps {
  page: PageRoute;
  user: UserProfile | null;
  cartCount: number;
  onNavigate: (page: PageRoute) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  page,
  user,
  cartCount,
  onNavigate,
}) => {
  const accountRoute: PageRoute = user
    ? user.role === 'admin'
      ? 'admin'
      : 'student'
    : 'auth';
  const accountActive = page === 'student' || page === 'admin' || page === 'auth';
  const storeActive = page === 'store' || page === 'course-detail';

  const items: Array<{
    key: string;
    label: string;
    active: boolean;
    icon: React.ReactNode;
    badge?: number;
    onClick: () => void;
  }> = [
    {
      key: 'home',
      label: 'خانه',
      active: page === 'home',
      icon: <Home className="h-5 w-5" />,
      onClick: () => onNavigate('home'),
    },
    {
      key: 'pharmacology',
      label: 'داروشناسی',
      active: page === 'pharmacology',
      icon: <Pill className="h-5 w-5" />,
      onClick: () => onNavigate('pharmacology'),
    },
    {
      key: 'prescriptions',
      label: 'نسخه‌خوانی',
      active: page === 'prescriptions',
      icon: <ClipboardList className="h-5 w-5" />,
      onClick: () => onNavigate('prescriptions'),
    },
    {
      key: 'store',
      label: 'فروشگاه',
      active: storeActive,
      icon: <ShoppingBag className="h-5 w-5" />,
      badge: cartCount > 0 ? cartCount : undefined,
      onClick: () => onNavigate('store'),
    },
    {
      key: 'account',
      label: user ? (user.role === 'admin' ? 'مدیریت' : 'پنل من') : 'ورود',
      active: accountActive,
      icon: <User className="h-5 w-5" />,
      onClick: () => onNavigate(accountRoute),
    },
  ];

  return (
    <nav
      aria-label="ناوبری موبایل"
      className="glass-surface-strong fixed inset-x-0 bottom-0 z-40 border-t border-white/15 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={item.onClick}
            className={`relative flex h-full flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
              item.active ? 'text-cyan-300' : 'text-slate-300 active:text-white'
            }`}
          >
            <span
              className={`relative flex h-7 w-10 items-center justify-center rounded-xl transition-colors ${
                item.active ? 'bg-cyan-400/18' : ''
              }`}
            >
              {item.icon}
              {item.badge !== undefined && (
                <span className="absolute -top-1 -left-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-slate-950">
                  {item.badge}
                </span>
              )}
            </span>
            <span className="text-[10px] font-semibold leading-none whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};
