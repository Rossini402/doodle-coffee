import { motion } from 'framer-motion';
import { TracePath } from './TracePath';

export const CatLatteIllustration = () => {
  // SVG Paths for the illustration
  const paths = {
    // A large coffee mug
    mugBody: "M 100 200 L 120 320 Q 200 360 280 320 L 300 200 Z",
    mugHandle: "M 300 220 Q 360 220 360 270 Q 360 320 290 300",
    
    // Coffee liquid surface (elliptical top)
    liquid: "M 100 200 Q 200 240 300 200 Q 200 160 100 200",
    
    // Cat peeking over the mug
    catHead: "M 140 200 Q 130 120 160 100 L 140 60 L 180 90 Q 200 80 220 90 L 260 60 L 240 100 Q 270 120 260 200",
    catEyesLeft: "M 170 140 Q 175 135 180 140",
    catEyesRight: "M 220 140 Q 225 135 230 140",
    catNose: "M 195 155 L 205 155 L 200 165 Z",
    
    // Paws holding the cup
    leftPaw: "M 90 220 Q 80 250 110 250 Q 130 240 120 210",
    rightPaw: "M 310 220 Q 320 250 290 250 Q 270 240 280 210",
    
    // Steam / Aroma
    steam1: "M 180 60 Q 160 30 180 10",
    steam2: "M 220 50 Q 240 20 220 0",
  };

  return (
    <div className="w-full max-w-md aspect-square mx-auto relative flex items-center justify-center">
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full drop-shadow-doodle" // Using our custom shadow
        style={{ overflow: 'visible' }}
      >
        {/* Cat Head */}
        <TracePath d={paths.catHead} delay={0} duration={1.5} />
        <TracePath d={paths.catEyesLeft} delay={1.2} duration={0.5} strokeWidth={4} />
        <TracePath d={paths.catEyesRight} delay={1.2} duration={0.5} strokeWidth={4} />
        <TracePath d={paths.catNose} delay={1.4} duration={0.3} strokeWidth={2} />

        {/* Cup */}
        <TracePath d={paths.mugBody} delay={0.5} duration={1.5} />
        <TracePath d={paths.mugHandle} delay={1.0} duration={1.0} />
        <TracePath d={paths.liquid} delay={1.5} duration={1.0} />

        {/* Paws */}
        <TracePath d={paths.leftPaw} delay={1.8} duration={0.8} />
        <TracePath d={paths.rightPaw} delay={1.8} duration={0.8} />

        {/* Steam */}
        <TracePath d={paths.steam1} delay={2.5} duration={1.5} strokeColor="#C68E17" />
        <TracePath d={paths.steam2} delay={2.8} duration={1.5} strokeColor="#C68E17" />
      </svg>
      
      {/* Floating Coffee Beans (Animated Divs for variety) */}
      <FloatingBean delay={3} x={320} y={50} rotate={15} />
      <FloatingBean delay={3.5} x={60} y={100} rotate={-20} />
    </div>
  );
};

const FloatingBean = ({ delay, x, y, rotate }: { delay: number, x: number, y: number, rotate: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, x, y }}
    animate={{ opacity: 1, scale: 1, rotate: [rotate, rotate + 10, rotate - 10, rotate] }}
    transition={{ 
      opacity: { delay, duration: 0.5 },
      scale: { delay, duration: 0.5 },
      rotate: { delay: delay + 0.5, duration: 2, repeat: Infinity, repeatType: "reverse" }
    }}
    className="absolute w-6 h-8 bg-doodle-caramel border-2 border-doodle-black rounded-full"
    style={{ left: 0, top: 0 }} // Positioning handled by initial x/y
  >
    {/* Bean center line */}
    <div className="absolute top-1/2 left-1/2 w-4 h-full border-l-2 border-doodle-black -translate-x-1/2 -translate-y-1/2 rounded-[50%]" />
  </motion.div>
);
