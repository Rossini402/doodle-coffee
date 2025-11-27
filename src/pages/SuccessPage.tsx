import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { DoodleButton } from '../components/DoodleButton';
import { Check, Coffee, Home } from 'lucide-react';
import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

export const SuccessPage = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);

  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    setTimeout(() => setOrderNumber((Math.random() * 1000).toFixed(0)), 0);

    // Trigger confetti on mount
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFB74D', '#FFD54F', '#A1887F', '#FFFFFF']
    });

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-doodle-bg text-doodle-black font-sans flex flex-col items-center justify-center p-6 max-w-md mx-auto text-center relative overflow-hidden">
      
      {/* Animated Success Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-32 h-32 bg-doodle-yellow rounded-full border-4 border-doodle-black flex items-center justify-center mb-8 relative z-10 shadow-doodle"
      >
        <Check size={64} strokeWidth={4} className="text-doodle-black" />
        
        {/* Decorative elements around icon */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 -m-4 border-2 border-doodle-orange rounded-[40%_60%_70%_30%/50%_60%_30%_60%] z-[-1]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-4xl font-bold mb-2 tracking-tight">Order Placed!</h1>
        <p className="text-xl font-medium text-gray-600 mb-8">
          Your coffee is being brewed with love (and doodles).
        </p>
      </motion.div>

      {/* "Receipt" Card Animation */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring" }}
        className="bg-white p-6 border-3 border-doodle-black rounded-xl shadow-sm w-full mb-8 relative"
      >
        {/* Receipt jagged top */}
        <div className="absolute -top-3 left-0 w-full h-4 bg-white border-t-3 border-doodle-black" 
             style={{ clipPath: 'polygon(0% 100%, 5% 0%, 10% 100%, 15% 0%, 20% 100%, 25% 0%, 30% 100%, 35% 0%, 40% 100%, 45% 0%, 50% 100%, 55% 0%, 60% 100%, 65% 0%, 70% 100%, 75% 0%, 80% 100%, 85% 0%, 90% 100%, 95% 0%, 100% 100%)' }}
        />
        
        <div className="flex flex-col gap-4 items-center py-4">
           <div className="animate-bounce">
             <Coffee size={48} />
           </div>
           <p className="font-bold text-lg">Order #{orderNumber}</p>
           <div className="w-full h-0.5 bg-doodle-black/20 dashed" />
           <p className="text-sm text-gray-500">Estimated Pickup</p>
           <p className="text-2xl font-bold">10 - 15 mins</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="w-full space-y-4"
      >
        <DoodleButton onClick={() => navigate('/')} className="w-full">
          <Home className="mr-2" size={20} />
          Back to Home
        </DoodleButton>
        
        <p className="text-sm text-gray-400 font-medium">
          Redirecting in {countdown}s...
        </p>
      </motion.div>

    </div>
  );
};
