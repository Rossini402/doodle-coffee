import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { DoodleButton } from '../components/DoodleButton';

export const CartPage = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { t } = useLanguage();

  const handleCheckout = () => {
    // In a real app, this would navigate to a checkout page or trigger an API
    // For this demo, we'll show a success state and clear the cart
    clearCart();
    navigate('/success');
  };

  return (
    <div className="min-h-screen bg-doodle-bg text-doodle-black font-sans flex flex-col max-w-md mx-auto relative overflow-hidden pb-24">
      {/* Header */}
      <header className="p-4 flex items-center justify-center border-b-3 border-doodle-black bg-white z-10 sticky top-0">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShoppingBag className="w-6 h-6" />
          {t.cart}
        </h1>
      </header>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 mt-20">
            <ShoppingBag size={64} opacity={0.2} />
            <p className="text-lg font-medium">{t.emptyCart}</p>
            <DoodleButton onClick={() => navigate('/menu')} size="sm">
              {t.browseMenu}
            </DoodleButton>
          </div>
        ) : (
          items.map((item) => (
            <motion.div 
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="border-2 border-doodle-black rounded-lg p-4 bg-white shadow-doodle relative group"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{t.products[item.name as keyof typeof t.products] || item.name}</h3>
                  <p className="text-sm text-gray-500">
                    {item.options.size} • {item.options.temp === 'hot' ? t.hot : t.ice} • {item.options.sugar}
                  </p>
                </div>
                <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-200">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 hover:bg-white rounded-md transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 hover:bg-white rounded-md transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="p-6 border-t-4 border-doodle-black bg-white space-y-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-20">
          <div className="flex justify-between items-center text-xl font-bold">
            <span>{t.total}</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <DoodleButton onClick={handleCheckout} className="w-full" size="lg">
            {t.checkout}
          </DoodleButton>
        </div>
      )}
    </div>
  );
};
