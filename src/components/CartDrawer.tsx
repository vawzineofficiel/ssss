import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, Loader2, ExternalLink, Lock } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useLanguage } from '@/contexts/LanguageContext';

const CartDrawer = () => {
  const { t, isRTL, language } = useLanguage();
  const { 
    items, 
    isOpen, 
    isLoading, 
    setOpen,
    updateQuantity, 
    removeItem, 
    createCheckout,
    getTotalItems,
    getTotalPrice
  } = useCartStore();
  
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleCheckout = async () => {
    // Detect if we're inside an iframe (Lovable preview) - Shopify blocks iframe loading
    const isInIframe = window.self !== window.top;
    
    // Detect mobile for optimized checkout flow
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
    
    // ALWAYS open blank window immediately to avoid popup blocker
    // This works both in iframe and standalone
    const popup = window.open('about:blank', '_blank');
    
    const checkoutUrl = await createCheckout();
    
    if (checkoutUrl) {
      if (popup && !popup.closed) {
        // Redirect the pre-opened popup to checkout
        popup.location.href = checkoutUrl;
        setOpen(false);
      } else {
        // Fallback: try to open new window (may be blocked but worth trying)
        const fallbackPopup = window.open(checkoutUrl, '_blank');
        if (!fallbackPopup) {
          // Last resort for mobile/blocked popups
          if (isInIframe) {
            // In iframe: create a temporary link and click it
            const link = document.createElement('a');
            link.href = checkoutUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } else {
            window.location.assign(checkoutUrl);
          }
        }
        setOpen(false);
      }
    } else {
      // Close empty popup if checkout failed
      if (popup && !popup.closed) {
        popup.close();
      }
    }
  };

  return (
    <>
      {/* Full-screen Loading Overlay - Always visible when loading */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center"
          >
            <div className="text-center text-cream">
              <div className="relative mb-6">
                <Lock className="w-8 h-8 mx-auto mb-2 text-primary" />
                <Loader2 className="w-14 h-14 animate-spin mx-auto text-primary" />
              </div>
              <p className="text-xl tracking-[0.2em] uppercase font-bold mb-2">
                Redirecting to Secure Checkout
              </p>
              <p className="text-sm text-cream/60 tracking-wide">
                جاري التحويل للدفع الآمن...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: isRTL ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={`fixed top-0 ${isRTL ? 'left-0' : 'right-0'} h-full w-full sm:w-[450px] bg-background z-50 flex flex-col shadow-2xl`}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                  <h2 className="text-xl font-display tracking-wide">{t('cart.title')}</h2>
                  {totalItems > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                      {totalItems}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  aria-label={t('common.close')}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
                      <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-4">{t('cart.empty')}</p>
                    <button
                      onClick={() => setOpen(false)}
                      className="text-primary hover:underline font-medium"
                    >
                      {t('cart.continueShopping')}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item, index) => (
                      <div
                        key={item.variantId}
                        className="flex gap-4 p-4 bg-muted/30 rounded-xl border border-border/50"
                      >
                        {/* Product Image */}
                        <div className="w-20 h-20 bg-secondary/20 rounded-lg overflow-hidden flex-shrink-0">
                          {item.product.node.images?.edges?.[0]?.node && (
                            <img
                              src={item.product.node.images.edges[0].node.url}
                              alt={item.product.node.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate text-sm">{item.product.node.title}</h4>
                          {item.variantTitle !== 'Default Title' && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {item.selectedOptions.map(opt => opt.value).join(' • ')}
                            </p>
                          )}
                          <p className="text-primary font-semibold mt-2">
                            {item.price.currencyCode} {parseFloat(item.price.amount).toFixed(2)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 mt-3">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.variantId)}
                          className="p-2 text-muted-foreground hover:text-destructive transition-colors self-start"
                          aria-label={t('cart.remove')}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-border p-6 bg-background space-y-4">
                  {/* Total */}
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{t('cart.total')}</span>
                    <span className="text-2xl font-display text-primary">
                      {items[0]?.price.currencyCode || 'USD'} {totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {language === 'ar' ? 'الشحن يُحسب عند الدفع.' : 'Shipping calculated at checkout.'}
                  </p>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={isLoading || items.length === 0}
                    className="w-full py-4 bg-primary text-primary-foreground font-medium tracking-wide rounded-xl flex items-center justify-center gap-3 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>{t('common.loading')}</span>
                      </>
                    ) : (
                      <>
                        <ExternalLink className="w-5 h-5" />
                        <span>{t('cart.checkout')}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CartDrawer;