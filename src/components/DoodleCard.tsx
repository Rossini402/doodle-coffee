import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface DoodleCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  title?: string;
}

export const DoodleCard = ({ children, className, onClick, title }: DoodleCardProps) => {
  return (
    <div 
      onClick={onClick}
      className={twMerge(
        "bg-white border-3 border-doodle-black shadow-doodle p-4 cursor-pointer transition-transform hover:-translate-y-1 active:translate-y-0 active:shadow-none",
        // Organic shape for card
        "rounded-[20px_4px_20px_4px]", 
        className
      )}
    >
      {title && (
        <h3 className="text-xl font-bold mb-2 border-b-2 border-doodle-black border-dashed pb-1 inline-block">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};
