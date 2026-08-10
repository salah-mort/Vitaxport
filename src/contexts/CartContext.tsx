import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { PRODUCTS } from '../data/products';

/**
 * Only identity is persisted — never the translated name. Storing the display
 * name would freeze it in whichever language was active when the item was added,
 * so an Arabic cart would keep showing English product names after a switch.
 */
export interface CartItem {
    id: number;
    slug: string;
    image: string;
    quantity: number;
}

export type CartInput = Omit<CartItem, 'quantity'>;

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: CartInput) => void;
    removeFromCart: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;
    totalCount: number;
    /** Sum of price(₪/kg) × quantity(kg), looked up live from the catalogue — never stored on the item. */
    totalPrice: number;
    isCartOpen: boolean;
    setIsCartOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'cart';

const isCartItem = (v: unknown): v is CartItem => {
    if (typeof v !== 'object' || v === null) return false;
    const o = v as Record<string, unknown>;
    return (
        typeof o.id === 'number' &&
        typeof o.slug === 'string' &&
        typeof o.image === 'string' &&
        typeof o.quantity === 'number'
    );
};

/**
 * Corrupt or outdated storage must never take the app down: a bad value here
 * used to throw during the very first render and leave a blank page that
 * survived every reload, because the bad value stayed in localStorage.
 */
const readStoredCart = (): CartItem[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];
        const parsed: unknown = JSON.parse(stored);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(isCartItem);
    } catch {
        return [];
    }
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(readStoredCart);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
        } catch {
            // Private-mode or quota errors must not break the cart in memory.
        }
    }, [cartItems]);

    const addToCart = (product: CartInput) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId: number, quantity: number) => {
        if (quantity < 1) return;
        setCartItems((prev) =>
            prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
        );
    };

    const clearCart = () => setCartItems([]);

    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const priceFor = (id: number) => PRODUCTS.find((p) => p.id === id)?.price ?? 0;
    const totalPrice = cartItems.reduce((sum, item) => sum + priceFor(item.id) * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalCount,
                totalPrice,
                isCartOpen,
                setIsCartOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
