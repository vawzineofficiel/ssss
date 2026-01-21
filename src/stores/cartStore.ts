import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ShopifyProduct, createShopifyCheckout, isShopifyConfigured } from '@/lib/shopify';
import { toast } from 'sonner';

export interface CartItem {
  product: ShopifyProduct;
  variantId: string;
  variantTitle: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  quantity: number;
  selectedOptions: Array<{
    name: string;
    value: string;
  }>;
}

interface CartStore {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  isOpen: boolean;
  
  // Actions
  addItem: (item: CartItem) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  cleanupLocalVariants: () => void;
  setCartId: (cartId: string) => void;
  setCheckoutUrl: (url: string) => void;
  setLoading: (loading: boolean) => void;
  setOpen: (open: boolean) => void;
  createCheckout: () => Promise<string | null>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
        totalQuantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      isLoading: false,
      isOpen: false,

      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find(i => i.variantId === item.variantId);
        
        if (existingItem) {
          set({
            items: items.map(i =>
              i.variantId === item.variantId
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          });
        } else {
          set({ items: [...items, item] });
        }
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.variantId === variantId ? { ...item, quantity } : item
          )
        });
      },

      removeItem: (variantId) => {
        set({
          items: get().items.filter(item => item.variantId !== variantId)
        });
      },

      clearCart: () => {
        set({ items: [], cartId: null, checkoutUrl: null });
      },

      // Clean up any local variants from old cart data - ensures unified checkout
      cleanupLocalVariants: () => {
        const { items } = get();
        const validItems = items.filter(item => !item.variantId.startsWith('local-variant-'));
        if (validItems.length !== items.length) {
          console.log('Cleaned up local variants from cart');
          set({ items: validItems });
        }
      },

      setCartId: (cartId) => set({ cartId }),
      setCheckoutUrl: (checkoutUrl) => set({ checkoutUrl }),
      setLoading: (isLoading) => set({ isLoading }),
      setOpen: (isOpen) => set({ isOpen }),

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((sum, item) => sum + (parseFloat(item.price.amount) * item.quantity), 0);
      },

      createCheckout: async () => {
        const { items, setLoading, setCheckoutUrl, cleanupLocalVariants } = get();
        if (items.length === 0) return null;

        setLoading(true);
        
        // Clean up any local variants before checkout attempt
        cleanupLocalVariants();
        const cleanedItems = get().items;
        
        if (cleanedItems.length === 0) {
          toast.error('Cart items need refresh', {
            description: 'Please add your items again for secure checkout.',
          });
          setLoading(false);
          return null;
        }
        
        try {
          if (!isShopifyConfigured()) {
            toast.error('Checkout temporarily unavailable', {
              description: 'Please contact us to complete your purchase.',
            });
            setLoading(false);
            return null;
          }

          const cartItems = cleanedItems.map(item => ({
            variantId: item.variantId,
            quantity: item.quantity,
          }));

          const checkoutUrl = await createShopifyCheckout(cartItems);
          
          if (checkoutUrl) {
            setCheckoutUrl(checkoutUrl);
            setLoading(false);
            return checkoutUrl;
          }
        } catch (error) {
          console.error('Checkout error:', error);
          toast.error('Checkout failed', {
            description: 'Please try again or contact us.',
          });
        }
        
        setLoading(false);
        return null;
      }
    }),
    {
      name: 'suqa-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
