import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Flame, Snowflake, Coffee, ShoppingBag } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { DoodleButton } from '../components/DoodleButton';
import { SugarCubeAnimation } from '../components/SugarCubeAnimation';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

export const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, totalItems } = useCart();
  const { t } = useLanguage();
  
  const SIZES = [
    { id: 'Small', label: t.size + ' (S)', priceMod: 0 },
    { id: 'Large', label: t.size + ' (L)', priceMod: 0.5 }
  ];
  const TEMPS = [
    { id: 'hot', icon: Flame, label: t.hot },
    { id: 'ice', icon: Snowflake, label: t.ice }
  ];
  const SUGAR_LEVELS = [
    { level: 0, label: '0%' },
    { level: 1, label: '30%' },
    { level: 2, label: '50%' },
    { level: 3, label: '100%' }
  ];

  const product = useMemo(() => 
    PRODUCTS.find(p => p.id === Number(id)) || PRODUCTS[0], 
    [id]
  );

  const [selectedSize, setSelectedSize] = useState('Small');
  const [selectedTemp, setSelectedTemp] = useState('hot');
  const [sugarLevel, setSugarLevel] = useState(1); // Index of SUGAR_LEVELS
  
  // Animation state for dropping sugar
  const [sugarDropKey, setSugarDropKey] = useState(0);
  const [isDroppingSugar, setIsDroppingSugar] = useState(false);
  const [droppingCount, setDroppingCount] = useState(1);
  const dropTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (dropTimeoutRef.current) clearTimeout(dropTimeoutRef.current);
    };
  }, []);

  const handleSugarChange = (levelIndex: number) => {
    // Animate if user selects any non-zero level, even if decreasing
    if (levelIndex > 0) {
      if (dropTimeoutRef.current) clearTimeout(dropTimeoutRef.current);
      
      setDroppingCount(levelIndex);
      setSugarDropKey(prev => prev + 1);
      setIsDroppingSugar(true);
      
      // Reset after animation
      dropTimeoutRef.current = setTimeout(() => {
        setIsDroppingSugar(false);
        dropTimeoutRef.current = null;
      }, 2000);
    }
    setSugarLevel(levelIndex);
  };

  const totalPrice = (product.price + (SIZES.find(s => s.id === selectedSize)?.priceMod || 0)).toFixed(2);

  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    const finalPrice = product.price + (SIZES.find(s => s.id === selectedSize)?.priceMod || 0);
    
    addToCart({
      productId: product.id,
      name: product.name,
      price: finalPrice,
      quantity: 1,
      options: {
        size: selectedSize,
        temp: selectedTemp,
        sugar: SUGAR_LEVELS[sugarLevel].label
      }
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-doodle-bg text-doodle-black font-sans flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="p-4 flex items-center justify-between z-10">
        <button onClick={() => navigate(-1)} className="p-2 border-2 border-doodle-black rounded-full hover:bg-gray-100 bg-white">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">{t.products[product.name as keyof typeof t.products] || product.name}</h1>
        <button 
          onClick={() => navigate('/cart')}
          className="p-2 border-2 border-doodle-black rounded-full hover:bg-gray-100 bg-white relative"
        >
          <ShoppingBag size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-doodle-orange text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-doodle-black transform rotate-12">
              {totalItems}
            </span>
          )}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 relative">
        
        {/* Central Illustration - Dynamic based on temp */}
        <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
           {/* Sugar Drop Animation Layer */}
           <AnimatePresence>
             {isDroppingSugar && <SugarCubeAnimation key={sugarDropKey} count={droppingCount} />}
           </AnimatePresence>

          <motion.div
             layout
             className="relative"
             animate={{ 
               rotate: selectedTemp === 'ice' ? [0, -1, 1, 0] : 0,
             }}
             transition={{ duration: 0.5 }}
           >
              {/* Background Glow based on Temp */}
              <motion.div 
                className="absolute inset-0 blur-2xl z-0"
                animate={{
                  background: selectedTemp === 'hot' 
                    ? 'radial-gradient(circle, rgba(255,160,50,0.3) 0%, rgba(255,255,255,0) 70%)' 
                    : 'radial-gradient(circle, rgba(100,200,255,0.3) 0%, rgba(255,255,255,0) 70%)'
                }}
              />

              {/* Simple SVG Cup */}
              <svg width="200" height="200" viewBox="0 0 200 200" className="drop-shadow-doodle relative z-10 overflow-visible">
                 <defs>
                   <filter id="wiggle">
                     <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="warp" />
                     <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="2" in="SourceGraphic" in2="warp" />
                   </filter>
                 </defs>

                 {/* Cup Body Outline (Back) */}
                 <path 
                   d={selectedSize === 'Small' 
                     ? "M 50 60 L 60 160 Q 100 180 140 160 L 150 60" 
                     : "M 40 40 L 60 170 Q 100 190 140 170 L 160 40"
                   } 
                   fill="white" 
                   stroke="#000" 
                   strokeWidth="4" 
                   strokeLinejoin="round"
                 />

                 {/* Liquid Layer */}
                 <motion.path 
                   d={selectedSize === 'Small'
                     ? "M 52 80 L 60 160 Q 100 180 140 160 L 148 80 Q 100 85 52 80"
                     : "M 42 60 L 60 170 Q 100 190 140 170 L 158 60 Q 100 65 42 60"
                   }
                   animate={{
                     fill: selectedTemp === 'hot' ? '#4a332a' : '#9c6f44' // Darker for hot, lighter for ice
                   }}
                   stroke="none"
                 />

                 {/* ICE MODE DETAILS */}
                 {selectedTemp === 'ice' && (
                    <g>
                       {/* Floating Ice Cubes - Semi-transparent & Rounded */}
                       <motion.g
                         animate={{ y: [0, 3, 0] }}
                         transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                       >
                         {/* Cube 1 */}
                         <rect x="75" y={selectedSize === 'Small' ? "90" : "70"} width="25" height="25" rx="5" 
                           fill="white" fillOpacity="0.5" stroke="#fff" strokeWidth="1"
                           transform={`rotate(10 ${75+12.5} ${selectedSize === 'Small' ? 90+12.5 : 70+12.5})`} 
                         />
                         {/* Cube 2 */}
                         <rect x="105" y={selectedSize === 'Small' ? "85" : "65"} width="20" height="20" rx="4" 
                           fill="white" fillOpacity="0.6" stroke="#fff" strokeWidth="1"
                           transform={`rotate(-15 ${105+10} ${selectedSize === 'Small' ? 85+10 : 65+10})`} 
                         />
                         {/* Cube 3 (Submerged) */}
                         <rect x="90" y={selectedSize === 'Small' ? "110" : "90"} width="22" height="22" rx="4" 
                           fill="white" fillOpacity="0.3" stroke="none"
                           transform={`rotate(5 ${90+11} ${selectedSize === 'Small' ? 110+11 : 90+11})`} 
                         />
                       </motion.g>

                       {/* Bubbles */}
                       <circle cx="80" cy={selectedSize === 'Small' ? "120" : "100"} r="2" fill="white" fillOpacity="0.6" />
                       <circle cx="120" cy={selectedSize === 'Small' ? "110" : "90"} r="1.5" fill="white" fillOpacity="0.6" />
                       
                       {/* Condensation on Cup Wall */}
                       <g opacity="0.6">
                          <circle cx="65" cy="140" r="1.5" fill="#a0d8ef" />
                          <circle cx="135" cy="130" r="2" fill="#a0d8ef" />
                          <circle cx="100" cy="160" r="1.5" fill="#a0d8ef" />
                          <circle cx="70" cy="100" r="1" fill="#a0d8ef" />
                       </g>
                    </g>
                 )}

                 {/* HOT MODE DETAILS */}
                 {selectedTemp === 'hot' && (
                    <g>
                       {/* Steam Animation */}
                       {[1, 2, 3].map((i) => (
                         <motion.path
                           key={i}
                           d={`M ${80 + i * 20} ${selectedSize === 'Small' ? 70 : 50} Q ${75 + i * 20} ${selectedSize === 'Small' ? 50 : 30} ${85 + i * 20} ${selectedSize === 'Small' ? 30 : 10}`}
                           stroke="#ccc"
                           strokeWidth="2"
                           fill="none"
                           strokeLinecap="round"
                           initial={{ pathLength: 0, opacity: 0, y: 10 }}
                           animate={{ 
                             pathLength: [0, 1, 1], 
                             opacity: [0, 0.6, 0],
                             y: [10, -10, -20]
                           }}
                           transition={{ 
                             duration: 2.5, 
                             repeat: Infinity, 
                             delay: i * 0.4,
                             ease: "easeInOut"
                           }}
                         />
                       ))}
                    </g>
                 )}

                 {/* Cup Body Highlights (Front glass reflection) */}
                 <path 
                   d={selectedSize === 'Small' 
                     ? "M 135 70 L 128 150" 
                     : "M 145 50 L 128 160"
                   }
                   stroke="white" 
                   strokeWidth="3" 
                   strokeLinecap="round"
                   opacity="0.3"
                 />
              </svg>
           </motion.div>
        </div>

        {/* Options Area */}
        <div className="w-full space-y-6">
          
          {/* Temperature */}
          <div className="flex justify-center gap-8">
            {TEMPS.map((temp) => (
              <button
                key={temp.id}
                onClick={() => setSelectedTemp(temp.id)}
                className="flex flex-col items-center gap-2 group relative"
              >
                <div className={`relative p-4 border-3 border-doodle-black rounded-full transition-all z-10 ${selectedTemp === temp.id ? 'bg-doodle-yellow' : 'bg-white'}`}>
                  <temp.icon size={32} strokeWidth={2.5} />
                </div>
                {selectedTemp === temp.id && (
                  <motion.div
                    layoutId="temp-selection"
                    className="absolute inset-0 -m-1 border-2 border-doodle-orange rounded-[60%_40%_50%_70%/50%_60%_40%_60%] z-0"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                <span className="font-bold">{temp.label}</span>
              </button>
            ))}
          </div>

          {/* Sweetness (Sugar Cubes Visual) */}
          <div className="bg-white border-3 border-doodle-black p-4 rounded-xl shadow-doodle">
            <h3 className="font-bold mb-3 text-center">{t.sugar}</h3>
            <div className="flex justify-between items-center px-2">
               {SUGAR_LEVELS.map((level, idx) => (
                 <button
                   key={idx}
                   onClick={() => handleSugarChange(idx)}
                   className="flex flex-col items-center gap-2 relative"
                 >
                    {/* Visual representation: Stacks of cubes */}
                    <div className="h-12 flex items-end justify-center gap-0.5">
                       {idx === 0 && <span className="text-xs font-bold text-gray-400">Ø</span>}
                       {Array.from({ length: idx }).map((_, cubeIdx) => (
                         <div key={cubeIdx} className="w-4 h-4 border border-doodle-black bg-white rounded-[2px]" />
                       ))}
                    </div>
                    
                    {/* Hand-drawn circle for selection */}
                    {sugarLevel === idx && (
                      <motion.div
                        layoutId="sugar-selection"
                        className="absolute inset-0 -m-2 border-2 border-doodle-orange rounded-[50%_40%_60%_30%/40%_50%_60%_50%]"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                    )}
                    <span className="text-xs font-bold">{level.label}</span>
                 </button>
               ))}
            </div>
          </div>

          {/* Cup Size */}
          <div className="flex justify-center gap-4">
             {SIZES.map(size => (
               <button
                 key={size.id}
                 onClick={() => setSelectedSize(size.id)}
                 className={`px-6 py-2 border-3 border-doodle-black rounded-lg font-bold transition-all flex items-center gap-2 ${
                   selectedSize === size.id 
                     ? 'bg-doodle-black text-white transform -rotate-2' 
                     : 'bg-white hover:bg-gray-50'
                 }`}
               >
                 <Coffee size={size.id === 'Small' ? 16 : 24} />
                 {size.label}
               </button>
             ))}
          </div>

        </div>
      </main>

      {/* Footer Action */}
      <footer className="p-6 bg-white border-t-3 border-doodle-black z-20 mt-4">
        <DoodleButton className="w-full" size="lg" onClick={handleAddToCart} disabled={isAdded}>
           {isAdded ? `${t.added} 🎉` : `${t.addToCart} - $${totalPrice}`}
        </DoodleButton>
      </footer>
    </div>
  );
};
