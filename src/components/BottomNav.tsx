import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Coffee, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

export const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { t } = useLanguage();

  // Only show on Home and Menu pages
  // Also show on Profile page now
  const allowedPaths = ['/', '/menu', '/profile', '/cart'];
  const shouldShow = allowedPaths.includes(location.pathname);

  if (!shouldShow) return null;

  const navItems = [
    {
      id: 'home',
      icon: Home,
      label: t.home,
      onClick: () => navigate('/'),
      isActive: location.pathname === '/'
    },
    {
      id: 'menu',
      icon: Coffee,
      label: t.menu,
      onClick: () => navigate('/menu'),
      isActive: location.pathname === '/menu'
    },
    {
      id: 'cart',
      icon: ShoppingBag,
      label: t.cart,
      onClick: () => navigate('/cart'),
      isActive: location.pathname === '/cart',
      badge: totalItems
    },
    {
      id: 'profile',
      icon: User,
      label: t.me,
      onClick: () => navigate('/profile'),
      isActive: location.pathname === '/profile'
    }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40">
      <div className="bg-white border-t-4 border-doodle-black px-6 py-3 pb-6 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={item.onClick}
            className="relative flex flex-col items-center gap-1 min-w-[64px] group"
          >
            {/* Active Indicator (Scribble) */}
            {item.isActive && (
              <motion.div
                layoutId="nav-active"
                className="absolute -top-1 w-12 h-12 bg-doodle-yellow/30 rounded-full z-0"
                style={{
                  clipPath: "polygon(10% 0%, 100% 10%, 90% 100%, 0% 90%)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            <div className={`relative z-10 transition-transform duration-200 ${item.isActive ? 'scale-110 -translate-y-1' : 'group-hover:scale-105'}`}>
              <item.icon 
                size={28} 
                strokeWidth={item.isActive ? 3 : 2}
                className={item.isActive ? 'text-doodle-black' : 'text-gray-500'} 
              />
              
              {/* Cart Badge */}
              {item.badge !== undefined && item.badge > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-doodle-orange text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border border-doodle-black"
                >
                  {item.badge}
                </motion.span>
              )}
            </div>
            
            <span className={`text-xs font-bold relative z-10 ${item.isActive ? 'text-doodle-black' : 'text-gray-500'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
