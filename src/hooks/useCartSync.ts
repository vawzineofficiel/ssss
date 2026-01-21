import { useEffect } from 'react';
import { useCartStore } from '@/stores/cartStore';

/**
 * Hook to synchronize cart state with Shopify
 * - Cleans up local variants on initial load
 * - Syncs cart when user returns from checkout (visibility change)
 */
export function useCartSync() {
  const cleanupLocalVariants = useCartStore(state => state.cleanupLocalVariants);
  const clearCart = useCartStore(state => state.clearCart);
  const items = useCartStore(state => state.items);

  useEffect(() => {
    // Clean up any local variants on mount
    cleanupLocalVariants();
    
    // Listen for visibility changes (user returning from checkout)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // Clean up local variants when user returns
        cleanupLocalVariants();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [cleanupLocalVariants, clearCart, items]);
}

export default useCartSync;
