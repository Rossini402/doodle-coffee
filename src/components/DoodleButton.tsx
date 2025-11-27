import { motion, type HTMLMotionProps } from 'framer-motion';
import { useMemo } from 'react';

interface DoodleButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg';
}

export const DoodleButton = ({ 
  children, 
  className = "", 
  variant = 'primary',
  size = 'md',
  ...props 
}: DoodleButtonProps) => {
  const baseStyles = "font-bold border-3 border-doodle-black shadow-doodle transition-transform active:translate-y-[2px] active:shadow-none flex items-center justify-center";
  
  const variants = {
    primary: "bg-doodle-orange text-white",
    secondary: "bg-white text-doodle-black",
    icon: "bg-doodle-yellow text-doodle-black rounded-full aspect-square p-0"
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-6 py-2 text-base",
    lg: "px-8 py-3 text-lg",
  };

  // Specific organic shape for the button
  const organicShape = variant === 'icon' 
    ? "rounded-[60%_40%_50%_50%/50%_45%_55%_50%]" // Pebble-like circle
    : "rounded-[255px_15px_225px_15px/15px_225px_15px_255px]"; // Wobbly rectangle

  // Use a pseudo-random value based on string length to avoid Math.random() impure warning during render
  // This is a simple workaround to get "random-looking" but deterministic rotation
  const randomRotate = useMemo(() => {
      const seed = typeof children === 'string' ? children.length : 5;
      return (seed % 4) - 2;
  }, [children]);

  return (
    <motion.button
      whileHover={{ scale: 1.05, rotate: randomRotate }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${variant !== 'icon' ? sizes[size] : ''} ${organicShape} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
