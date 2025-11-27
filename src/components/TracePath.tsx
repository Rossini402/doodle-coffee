import { motion } from 'framer-motion';

interface TracePathProps {
  d: string;
  className?: string;
  duration?: number;
  delay?: number;
  strokeColor?: string;
  strokeWidth?: number;
}

export const TracePath = ({
  d,
  className = "",
  duration = 2,
  delay = 0,
  strokeColor = "#000000",
  strokeWidth = 3
}: TracePathProps) => {
  return (
    <motion.path
      d={d}
      fill="transparent"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: { duration, ease: "easeInOut", delay },
        opacity: { duration: 0.1, delay } // Appear instantly when drawing starts
      }}
      className={className}
    />
  );
};
