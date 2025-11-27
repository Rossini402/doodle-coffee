import { createContext, useContext, useState, type ReactNode } from 'react';

export interface CartItem {
  id: string; // Unique ID for this specific customization
  productId: number;
  name: string;
  price: number;
  quantity: number;
  options: {
    size: string;
    temp: string;
    sugar: string;
  };
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (newItem: Omit<CartItem, 'id'>) => {
    setItems(prev => {
      // Check if identical item exists (same product and same options)
      const existing = prev.find(item => 
        item.productId === newItem.productId &&
        item.options.size === newItem.options.size &&
        item.options.temp === newItem.options.temp &&
        item.options.sugar === newItem.options.sugar
      );

      if (existing) {
        return prev.map(item => 
          item.id === existing.id 
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      
      return [...prev, { ...newItem, id: Math.random().toString(36).slice(2, 11) }];
    });
    // Optional: Open cart on add, or just let the user open it. 
    // For better UX, we might just show a notification, but for now let's auto-open to confirm.
    // setIsCartOpen(true); 
  };

  const removeFromCart = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setItems([]);

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      items, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      totalPrice,
      totalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
