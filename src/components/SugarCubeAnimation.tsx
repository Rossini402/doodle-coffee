import { motion } from 'framer-motion';
import { useMemo } from 'react';

// Simple deterministic random function
const seededRandom = (seed: number) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

export const SugarCubeAnimation = ({ count }: { count: number }) => {
  // Generate random values once
  const randomValues = useMemo(() => {
    return Array.from({ length: count }).map((_, idx) => {
      // Use index and count as seed components to get deterministic "randomness"
      const r1 = seededRandom(idx * 123 + count);
      const r2 = seededRandom(idx * 456 + count);
      
      return {
        rotate: r1 * 360,
        xOffset: r2 * 20 - 10
      };
    });
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {randomValues.map((val, i) => (
        <motion.div
          key={i}
          initial={{ y: -50, opacity: 1, rotate: 0 }}
          animate={{ 
            y: [0, 200], 
            opacity: [1, 1, 0],
            rotate: [0, val.rotate] 
          }}
          transition={{ 
            duration: 0.8, 
            ease: [0.5, 0, 1, 1], // Cubic bezier for gravity acceleration
            delay: i * 0.15 
          }}
          className="absolute w-6 h-6 border-2 border-doodle-black bg-white rounded-sm flex items-center justify-center"
          style={{ 
            left: `${50 + val.xOffset}%`, // Randomize horizontal position slightly around center
            boxShadow: '2px 2px 0px #000'
          }}
        >
           {/* Inner detail of sugar cube */}
           <div className="w-3 h-3 border border-doodle-black/20 rounded-[1px]" />
        </motion.div>
      ))}
      
      {/* Splash effect at the bottom */}
      <motion.div
         initial={{ scale: 0, opacity: 0 }}
         animate={{ 
           scale: [0, 1.2, 1.5], 
           opacity: [0, 1, 0],
           y: [0, -10]
         }}
         transition={{ delay: 0.6, duration: 0.4 }}
         className="absolute bottom-16 left-1/2 -translate-x-1/2 flex justify-center items-end gap-1"
      >
        <div className="w-2 h-6 bg-doodle-caramel rounded-full transform -rotate-45" />
        <div className="w-2 h-8 bg-doodle-caramel rounded-full -mt-2" />
        <div className="w-2 h-6 bg-doodle-caramel rounded-full transform rotate-45" />
      </motion.div>
    </div>
  );
};
