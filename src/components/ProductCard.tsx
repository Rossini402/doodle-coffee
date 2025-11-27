import { Plus } from 'lucide-react';
import { DoodleButton } from './DoodleButton';

interface ProductProps {
  name: string;
  price: string;
  imageComponent: React.ReactNode;
  tags?: string[];
  onClick?: () => void;
}

export const ProductCard = ({ name, price, imageComponent, tags, onClick }: ProductProps) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white border-3 border-doodle-black p-4 mb-4 shadow-doodle relative rounded-lg flex items-center gap-4 cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Product Image Area (Left) */}
      <div className="w-20 h-20 bg-doodle-bg border-2 border-doodle-black rounded-md flex items-center justify-center overflow-hidden shrink-0">
         {imageComponent}
      </div>

      {/* Product Details (Middle) */}
      <div className="flex-grow">
        <h3 className="font-bold text-lg leading-tight mb-1">{name}</h3>
        {tags && (
          <div className="flex gap-1 mb-2">
            {tags.map(tag => (
              <span key={tag} className="text-[10px] bg-gray-200 border border-doodle-black px-1 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="font-bold text-doodle-orange">{price}</div>
      </div>

      {/* Add Button (Right) */}
      <DoodleButton variant="icon" size="sm" className="w-10 h-10 shrink-0">
        <Plus strokeWidth={4} size={20} />
      </DoodleButton>
    </div>
  );
};
