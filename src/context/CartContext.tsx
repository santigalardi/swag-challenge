import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useState,
  useEffect,
} from 'react';
import { CartItem } from '../types/Product';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (
    item: Omit<CartItem, 'quantity' | 'totalPrice'> & { stock: number },
    quantity: number,
  ) => void;
  removeFromCart: (
    productId: number,
    selectedColor?: string,
    selectedSize?: string,
  ) => void;
  clearCart: () => void;
  stockAlert: boolean;
  setStockAlert: (val: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: FC<{ children: ReactNode }> = ({ children }) => {
  // Carga inicial desde localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [stockAlert, setStockAlert] = useState(false);

  // Sincroniza cada vez que cartItems cambia
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (
    item: Omit<CartItem, 'quantity' | 'totalPrice'> & { stock: number },
    quantity: number,
  ) => {
    setCartItems((prev) => {
      // Cantidad total ya agregada del mismo producto (todas las combinaciones)
      const totalInCart = prev
        .filter((i) => i.id === item.id)
        .reduce((sum, i) => sum + i.quantity, 0);

      const exists = prev.find(
        (i) =>
          i.id === item.id &&
          i.selectedColor === item.selectedColor &&
          i.selectedSize === item.selectedSize,
      );

      const allowedQty = Math.min(quantity, item.stock - totalInCart);
      if (allowedQty <= 0) {
        setStockAlert(true);
        setTimeout(() => setStockAlert(false), 3000); // desaparece después de 3s
        return prev;
      }

      if (exists) {
        return prev.map((i) =>
          i.id === item.id &&
          i.selectedColor === item.selectedColor &&
          i.selectedSize === item.selectedSize
            ? {
                ...i,
                quantity: i.quantity + allowedQty,
                totalPrice: i.unitPrice * (i.quantity + allowedQty),
              }
            : i,
        );
      }

      const newItem: CartItem = {
        ...item,
        quantity: allowedQty,
        totalPrice: item.unitPrice * allowedQty,
      };
      return [...prev, newItem];
    });
  };

  const removeFromCart = (
    productId: number,
    selectedColor?: string,
    selectedSize?: string,
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (i) =>
          !(
            i.id === productId &&
            i.selectedColor === selectedColor &&
            i.selectedSize === selectedSize
          ),
      ),
    );
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        stockAlert,
        setStockAlert,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
