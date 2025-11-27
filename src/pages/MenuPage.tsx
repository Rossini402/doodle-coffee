import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

import { CATEGORIES, PRODUCTS } from '../data/products';

export const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState("Latte");
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { t } = useLanguage();

  const filteredProducts = PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-doodle-bg text-doodle-black font-sans flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="p-4 flex items-center justify-between border-b-3 border-doodle-black bg-white z-10 sticky top-0">
        <button onClick={() => navigate(-1)} className="p-2 border-2 border-doodle-black rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">{t.menu}</h1>
        <button 
          onClick={() => navigate('/cart')}
          className="p-2 border-2 border-doodle-black rounded-full hover:bg-gray-100 relative"
        >
          <ShoppingBag size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-doodle-orange text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border border-doodle-black">
              {totalItems}
            </span>
          )}
        </button>
      </header>

      <div className="flex flex-grow overflow-hidden">
        {/* Sidebar Navigation (Marker Pen Effect) */}
        <aside className="w-24 bg-white border-r-3 border-doodle-black flex flex-col overflow-y-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="relative p-4 text-left font-bold text-lg focus:outline-none"
            >
              {/* Marker Pen Background Effect */}
              {activeCategory === cat && (
                <motion.div
                  layoutId="marker-bg"
                  className="absolute inset-0 bg-doodle-black z-0"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{
                    clipPath: "polygon(0% 10%, 95% 5%, 100% 90%, 5% 95%)" // Rough edges
                  }}
                />
              )}
              
              {/* Text */}
              <span className={`relative z-10 transition-colors duration-200 ${activeCategory === cat ? 'text-white' : 'text-doodle-black'}`}>
                {t.categories[cat as keyof typeof t.categories] || cat}
              </span>
            </button>
          ))}
        </aside>

        {/* Product List */}
        <main className="flex-1 p-4 pb-24 overflow-y-auto bg-doodle-bg">
           <AnimatePresence mode='wait'>
             <motion.div
               key={activeCategory}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.2 }}
             >
               <h2 className="text-3xl font-bold mb-4 rotate-[-2deg] inline-block border-b-4 border-doodle-yellow">
                 {t.categories[activeCategory as keyof typeof t.categories] || activeCategory}
               </h2>
               
               {filteredProducts.map(product => (
                 <ProductCard 
                   key={product.id}
                  name={t.products[product.name as keyof typeof t.products] || product.name}
                  price={`$${product.price.toFixed(2)}`}
                  tags={product.tags.map(tag => t.products[tag as keyof typeof t.products] || tag)}
                  onClick={() => navigate(`/product/${product.id}`)}
                   imageComponent={
                     // Placeholder for SVG illustration
                     <div className="text-4xl">☕️</div>
                   }
                 />
               ))}
               
               {filteredProducts.length === 0 && (
                 <div className="text-center py-10 opacity-50">
                    <p>{t.noCoffee}</p>
                    <p className="text-sm">{t.maybeCatDrank}</p>
                 </div>
               )}
             </motion.div>
           </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
