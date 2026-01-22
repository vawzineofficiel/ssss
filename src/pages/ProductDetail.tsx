import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Minus, Plus, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchProductByHandle, fetchShopifyProducts, ShopifyProduct } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import { useGeolocation } from '@/hooks/useGeolocation';
import { formatMoney } from '@/lib/money';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getProductDescription, isDiscoverySet } from '@/data/productDescriptions';
import { getDynamicRecommendations } from '@/data/productRecommendations';
import { getOfficialPrice } from '@/data/officialPrices';

// Privilege gallery images
import privilegeMain from '@/assets/products/privilege.png';
import privilegeOpenBox from '@/assets/products/privilege-open-box.png';
import privilegeFullSet from '@/assets/products/privilege-full-set.png';
import privilegeWithBox from '@/assets/products/privilege-with-box.png';
import privilegeOudWood1 from '@/assets/products/privilege-oud-wood-1.jpg';
import privilegeOudWood2 from '@/assets/products/privilege-oud-wood-2.jpg';
import privilegeSpray from '@/assets/products/privilege-spray.jpg';
import privilegeDesert from '@/assets/products/privilege-desert.jpg';
import privilegeOudTree from '@/assets/products/privilege-oud-tree.png';

// GCC gallery images
import gccMain from '@/assets/products/gcc.png';

import gccWithBoxNew from '@/assets/products/gcc-with-box-new.jpg';
import gccMainNew from '@/assets/products/gcc-main-new.png';
import gccFullSet from '@/assets/products/gcc-full-set.png';
import gccOpenBox from '@/assets/products/gcc-open-box.png';
import gccBoxBottleOud from '@/assets/products/gcc-box-bottle-oud.jpg';
import gccSandSmoke from '@/assets/products/gcc-sand-smoke.jpg';
import gccGoldenRocks from '@/assets/products/gcc-golden-rocks.jpg';
import gccBoxOud5 from '@/assets/products/gcc-box-oud-5.png';
import gccOudWood8 from '@/assets/products/gcc-oud-wood-8.png';
import gccOudWood1 from '@/assets/products/gcc-oud-wood-1.jpg';
import gccOudWood2 from '@/assets/products/gcc-oud-wood-2.jpg';
import gccOudWood3 from '@/assets/products/gcc-oud-wood-3.jpg';
import gccSmokeGold9 from '@/assets/products/gcc-smoke-gold-9.png';

// Discovery Set gallery images
import discoverySetMain from '@/assets/products/discovery-set.png';
import discoverySetWithBox from '@/assets/products/discovery-set-with-box.png';
import discoverySetOpenBox from '@/assets/products/discovery-set-open-box.png';
import discoverySetBox from '@/assets/products/discovery-set-box.png';
import discoverySetOudWood1 from '@/assets/products/discovery-set-oud-wood-1.png';
import discoverySetBottlesOud from '@/assets/products/discovery-set-bottles-oud.jpg';
import discoverySetOudWood2 from '@/assets/products/discovery-set-oud-wood-2.jpg';
import discoverySetDesert from '@/assets/products/discovery-set-desert.jpg';
import discoverySetCloseup from '@/assets/products/discovery-set-closeup.jpg';
import discoverySetBoxBottles from '@/assets/products/discovery-set-box-bottles.png';
import discoverySetBoxBottlesBlack from '@/assets/products/discovery-set-box-bottles-black.png';
import discoverySetAllBoxes from '@/assets/products/discovery-set-all-boxes.png';
import discoverySetOpenBoxOud from '@/assets/products/discovery-set-open-box-oud.png';

// Vida gallery images
import vidaMain from '@/assets/products/vida.png';
import vidaWithBox from '@/assets/products/vida-with-box.png';
import vidaFullSet from '@/assets/products/vida-full-set.png';
import vidaOpenBox from '@/assets/products/vida-open-box.png';
import vidaOudWood from '@/assets/products/vida-oud-wood.jpg';
import vidaSunsetRocks from '@/assets/products/vida-sunset-rocks.jpg';
import vidaRoses from '@/assets/products/vida-roses.jpg';
import vidaDesertCamels from '@/assets/products/vida-desert-camels.jpg';

// Elite gallery images
import eliteMain from '@/assets/products/elite.png';
import eliteWithBox from '@/assets/products/elite-with-box.png';
import eliteFullSet from '@/assets/products/elite-full-set.png';
import eliteOpenBox from '@/assets/products/elite-open-box.png';
import eliteDesertSand from '@/assets/products/elite-desert-sand.jpg';
import eliteOudWood1 from '@/assets/products/elite-oud-wood-1.jpg';
import eliteOudWood2 from '@/assets/products/elite-oud-wood-2.jpg';
import eliteOudWood3 from '@/assets/products/elite-oud-wood-3.jpg';
import eliteOudWood4 from '@/assets/products/elite-oud-wood-4.png';
import eliteOudPieces from '@/assets/products/elite-oud-pieces.jpg';
import eliteSunsetPedestal from '@/assets/products/elite-sunset-pedestal.jpg';

// Royal gallery images
import royalMain from '@/assets/products/royal.png';
import royalWithBox from '@/assets/products/royal-with-box.png';
import royalFullSet from '@/assets/products/royal-full-set.png';
import royalOpenBox from '@/assets/products/royal-open-box.png';
import royalDesertSunset1 from '@/assets/products/royal-desert-sunset-1.jpg';
import royalDesertSunset2 from '@/assets/products/royal-desert-sunset-2.jpg';
import royalOudWood1 from '@/assets/products/royal-oud-wood-1.jpg';
import royalOudWood2 from '@/assets/products/royal-oud-wood-2.jpg';

// Highness gallery images
import highnessMain from '@/assets/products/highness.png';
import highnessWithBox from '@/assets/products/highness-with-box.png';
import highnessFullSet from '@/assets/products/highness-full-set.png';
import highnessOpenBox from '@/assets/products/highness-open-box.png';
import highnessOudWood1 from '@/assets/products/highness-oud-wood-1.jpg';
import highnessOudWood2 from '@/assets/products/highness-oud-wood-2.jpg';
import highnessDesertCamels from '@/assets/products/highness-desert-camels.jpg';

// Map of product handles to their main local images (overrides Shopify images)
const productMainImages: Record<string, { main: string; box: string }> = {
  'gcc-signature': { main: gccMainNew, box: gccOpenBox },
  privilege: { main: privilegeWithBox, box: privilegeOpenBox },
  'discovery-set': { main: discoverySetBox, box: discoverySetBoxBottles },
  vida: { main: vidaWithBox, box: vidaOpenBox },
  elite: { main: eliteWithBox, box: eliteOpenBox },
  royal: { main: royalWithBox, box: royalOpenBox },
  highness: { main: highnessWithBox, box: highnessOpenBox }
};

// Map of product handles to their additional local images
const productLocalImages: Record<string, string[]> = {
  'gcc-signature': [
    gccMain,
    gccBoxOud5,
    gccOudWood1,
    gccOudWood2,
    gccOudWood8,
    gccSmokeGold9,
    gccSandSmoke
  ],
  privilege: [
    privilegeMain,          // 3. الزجاجة الرئيسية
    privilegeFullSet,       // 4. المجموعة الكاملة
    privilegeOudWood2,      // 5. خشب العود 2
    privilegeOudWood1,      // 6. خشب العود 1
    privilegeSpray,         // 7. البخاخ
    privilegeDesert,        // 8. الصحراء
    privilegeOudTree        // 9. شجرة العود
  ],
  'discovery-set': [
    discoverySetOpenBox,          // 3. العلبة المفتوحة
    discoverySetCloseup,          // 4. صورة الزجاجات عن قرب
    discoverySetOudWood1,         // 5. العلبة على خشب العود
    discoverySetBoxBottlesBlack,  // 6. العلبة مع الزجاجات السوداء
    discoverySetOpenBoxOud,       // 7. العلبة المفتوحة مع العود
    discoverySetBottlesOud,       // 8.
    discoverySetDesert,           // 9. الصحراء
    discoverySetAllBoxes          // 10. جميع العلب
  ],
  vida: [
    vidaMain,               // 3. الزجاجة الرئيسية
    vidaFullSet,            // 4. المجموعة الكاملة
    vidaOudWood,            // 5. خشب العود
    vidaSunsetRocks,        // 6. غروب الشمس
    vidaDesertCamels,       // 7. الجمال في الصحراء
    vidaRoses               // 8. الورود
  ],
  elite: [
    eliteMain,              // 3. الزجاجة الرئيسية
    eliteFullSet,           // 4. المجموعة الكاملة
    eliteOudWood2,          // 5. خشب العود 2
    eliteOudWood4,          // 6. خشب العود 4
    eliteOudWood3,          // 7. خشب العود 3
    eliteOudPieces,         // 8. قطع العود
    eliteDesertSand,
    eliteOudWood1,
    eliteSunsetPedestal
  ],
  royal: [
    royalMain,              // 3. الزجاجة الرئيسية
    royalFullSet,           // 4. المجموعة الكاملة
    royalOudWood1,          // 5. خشب العود 1
    royalOudWood2,          // 6. خشب العود 2
    royalDesertSunset1,     // 7. غروب الصحراء 1
    royalDesertSunset2      // 8. غروب الصحراء 2
  ],
  highness: [
    highnessMain,             // 3. الزجاجة الرئيسية
    highnessFullSet,          // 4. المجموعة الكاملة
    highnessOudWood2,         // 5. Texture خشب العود
    highnessOudWood1,         // 6. خشب العود
    highnessDesertCamels      // 7. الجِمال في الصحراء
  ]
};
const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const navigate = useNavigate();

  const resolvedHandle = useMemo(() => {
    const h = (handle || '').toLowerCase();
    if (h === 'gcc') return 'gcc-signature';
    return h;
  }, [handle]);

  // Backward-compat: if any old link goes to /product/gcc, canonicalize to the real Shopify handle
  useEffect(() => {
    if ((handle || '').toLowerCase() === 'gcc') {
      navigate('/product/gcc-signature', { replace: true });
    }
  }, [handle, navigate]);

  const { t, language } = useLanguage();
  const { countryCode } = useGeolocation();
  const { addItem, setOpen } = useCartStore();

  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [suggestedProducts, setSuggestedProducts] = useState<ShopifyProduct[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const loadProduct = async () => {
      if (!resolvedHandle) return;
      setLoading(true);
      setCurrentImageIndex(0);
      try {
        const productData = await fetchProductByHandle(resolvedHandle, countryCode);
        setProduct(productData);
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [resolvedHandle, countryCode]);

  // Load suggested products - 2 DYNAMIC random recommendations
  useEffect(() => {
    const loadSuggestedProducts = async () => {
      try {
        const products = await fetchShopifyProducts(20, countryCode);

        // Get 2 random recommended product handles (different each time)
        const recommendedHandles = getDynamicRecommendations(resolvedHandle);

        // Filter to get only the recommended products
        const recommended = products.filter((p) =>
          recommendedHandles.includes(p.node.handle.toLowerCase())
        );

        // Sort by the order in recommendedHandles
        const sorted = recommended.sort((a, b) => {
          const aIndex = recommendedHandles.indexOf(a.node.handle.toLowerCase());
          const bIndex = recommendedHandles.indexOf(b.node.handle.toLowerCase());
          return aIndex - bIndex;
        });

        // Take only first 2
        setSuggestedProducts(sorted.slice(0, 2));
      } catch (error) {
        console.error('Error loading suggested products:', error);
      }
    };

    loadSuggestedProducts();
  }, [resolvedHandle, countryCode]);

  // Image gallery navigation - combine Shopify images with local lifestyle images
  const shopifyImages = product?.node.images.edges || [];
  const localImages = resolvedHandle ? productLocalImages[resolvedHandle] || [] : [];
  const mainLocalImages = resolvedHandle ? productMainImages[resolvedHandle] : null;

  const allImages = useMemo(() => {
    const images: {
      url: string;
      altText: string | null;
      isLocal: boolean;
    }[] = [];

    // If we have local main images, use them instead of Shopify images
    if (mainLocalImages) {
      images.push({
        url: mainLocalImages.main,
        altText: product?.node.title || 'Product',
        isLocal: true,
      });
      images.push({
        url: mainLocalImages.box,
        altText: `${product?.node.title || 'Product'} packaging`,
        isLocal: true,
      });
    } else {
      // Add Shopify images first
      shopifyImages.forEach((img) => {
        images.push({
          url: img.node.url,
          altText: img.node.altText,
          isLocal: false,
        });
      });
    }

    // Add local lifestyle images
    localImages.forEach((url, index) => {
      images.push({
        url,
        altText: `${product?.node.title || 'Product'} lifestyle ${index + 1}`,
        isLocal: true,
      });
    });
    return images;
  }, [shopifyImages, localImages, mainLocalImages, product?.node.title]);

  const currentImage = allImages[currentImageIndex]?.url || '';
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };
  const selectedVariant = product?.node.variants.edges[selectedVariantIndex]?.node;
  const officialPrice = resolvedHandle ? getOfficialPrice(resolvedHandle) : null;
  const price =
    officialPrice?.toString() ||
    selectedVariant?.price.amount ||
    product?.node.priceRange.minVariantPrice.amount ||
    '0';
  const marketCurrencyCode =
    selectedVariant?.price.currencyCode ||
    product?.node.priceRange.minVariantPrice.currencyCode ||
    'USD';
  const displayAmount =
    marketCurrencyCode === 'AED' && officialPrice
      ? officialPrice
      : price;
  const [isRetrying, setIsRetrying] = useState(false);

  const handleAddToBag = async () => {
    if (!product || !selectedVariant) {
      toast.error('Please select a variant');
      return;
    }

    // Block local variants - they will fail at checkout
    if (selectedVariant.id.startsWith('local-variant-')) {
      setIsRetrying(true);
      toast.loading('Syncing with store...', { id: 'sync-retry' });

      try {
        // Retry fetching from Shopify to get real variant
        const freshProduct = await fetchProductByHandle(resolvedHandle, countryCode);
        if (
          freshProduct &&
          !freshProduct.node.variants.edges[0]?.node.id.startsWith('local-variant-')
        ) {
          setProduct(freshProduct);
          setSelectedVariantIndex(0);
          toast.success('Synced! Please add to bag again.', { id: 'sync-retry' });
        } else {
          toast.error('Connection issue', {
            id: 'sync-retry',
            description: 'Please check your internet and refresh the page.',
          });
        }
      } catch (error) {
        toast.error('Connection issue', {
          id: 'sync-retry',
          description: 'Please refresh the page to continue shopping.',
        });
      } finally {
        setIsRetrying(false);
      }
      return;
    }

    addItem({
      product: product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: quantity,
      selectedOptions: selectedVariant.selectedOptions,
    });
    toast.success(t('cart.addedToCart'), {
      position: 'top-center',
    });
    setOpen(true);
  };
  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  // Get product info - Unisex for all, 100 ML for all except Discovery Set
  const getProductInfo = () => {
    const isDiscovery = resolvedHandle ? isDiscoverySet(resolvedHandle) : false;
    return {
      type: 'Unisex',
      size: isDiscovery ? '5ML' : '100 ML',
    };
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };
  if (loading) {
    return <div className="min-h-screen bg-[#F0EAE0]">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} className="text-center">
            <div className="w-16 h-16 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground tracking-widest uppercase text-xl">{t('common.loading')}</p>
          </motion.div>
        </div>
        <Footer />
      </div>;
  }
  if (!product) {
    return <div className="min-h-screen bg-[#F0EAE0]">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <h1 className="text-4xl font-bold tracking-widest uppercase mb-4">{t('products.productNotFound')}</h1>
          <button onClick={() => navigate('/')} className="text-xl tracking-widest uppercase underline underline-offset-4 hover:opacity-70 transition-opacity">
            {t('products.returnHome')}
          </button>
        </div>
        <Footer />
      </div>;
  }
  const isRTL = language === 'ar';
  return <div className={`min-h-screen bg-[#F0EAE0] ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <Helmet>
        <title>{product.node.title} | SUQA OUD</title>
        <meta name="description" content={product.node.description.slice(0, 160)} />
      </Helmet>
      
      <Header />
      
      <main className="pt-[72px] sm:pt-[80px] lg:pt-[140px]">

        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-140px)]">
          {/* Left Side - Product Image Gallery */}
          <motion.div 
            initial={false}
            animate={{ opacity: 1 }}
            className="w-full lg:w-1/2 bg-[#F0EAE0] flex items-center justify-center p-8 lg:p-16 min-h-[50vh] lg:min-h-full lg:sticky lg:top-[140px] lg:h-[calc(100vh-140px)] relative">
            {/* Left Arrow */}
            {allImages.length > 1 && <button onClick={prevImage} className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-white/80 hover:bg-white rounded-full shadow-lg transition-all z-10">
                <ChevronLeft className="h-5 w-5 lg:h-6 lg:w-6" />
              </button>}

            {/* Product Image - optimized loading */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img 
                key={currentImageIndex} 
                initial={{ opacity: 0.85, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.85, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                src={currentImage} 
                alt={product.node.title} 
                className="max-w-full max-h-[60vh] lg:max-h-[70vh] object-contain"
                loading={currentImageIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={currentImageIndex === 0 ? "high" : "auto"}
              />
            </AnimatePresence>

            {/* Right Arrow */}
            {allImages.length > 1 && <button onClick={nextImage} className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-white/80 hover:bg-white rounded-full shadow-lg transition-all z-10">
                <ChevronRight className="h-5 w-5 lg:h-6 lg:w-6" />
              </button>}

            {/* Image Indicators + Thumbnails */}
            {allImages.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 w-[min(560px,92%)]">
                <div className="flex items-center gap-3">
                  <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">
                    {currentImageIndex + 1}/{allImages.length}
                  </span>
                  <div className="flex gap-2">
                    {allImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        aria-label={`View image ${index + 1}`}
                        className={`h-2 rounded-full transition-all ${index === currentImageIndex ? 'bg-primary w-4' : 'bg-primary/30 hover:bg-primary/50 w-2'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 overflow-x-auto max-w-full pb-1">
                  {allImages.map((img, index) => (
                    <button
                      key={`thumb-${index}`}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`shrink-0 rounded-md border bg-background/60 backdrop-blur-sm p-1 transition-all ${index === currentImageIndex ? 'border-primary ring-2 ring-primary/30' : 'border-border hover:border-primary/50'}`}
                      aria-label={`Select image ${index + 1}`}
                    >
                      <img
                        src={img.url}
                        alt={img.altText ?? `${product.node.title} image ${index + 1}`}
                        className="h-12 w-12 object-contain"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Side - Product Details */}
          <motion.div initial={{
          opacity: 0,
          x: isRTL ? -30 : 30
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6,
          delay: 0.3
        }} className="w-full lg:w-1/2 p-6 lg:p-12 xl:p-16 flex flex-col" style={{ backgroundColor: '#F0EAE0' }}>
            {/* Product Title */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-[0.2em] uppercase mb-3 text-[#7f4721]">
              {handle === 'gcc-signature' ? 'GCC' : product.node.title}
            </h1>

            {/* Product Type & Size */}
            {(() => {
              const productInfo = getProductInfo();
              return (
                <div className="flex flex-col gap-1 mb-6">
                  <p className="text-lg tracking-[0.15em] text-[#7f4721] uppercase">
                    {productInfo.type}
                  </p>
                  {productInfo.size && (
                    <p className="text-lg tracking-[0.15em] text-[#7f4721] uppercase">
                      {productInfo.size}
                    </p>
                  )}
                </div>
              );
            })()}

            {/* Price */}
            <p className="text-xl lg:text-2xl font-bold tracking-wider mb-8 text-[#7f4721]">
              {formatMoney(displayAmount, marketCurrencyCode, language)}
            </p>

            {/* Divider */}
            <div className="w-full h-px bg-border mb-8" />

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-8">
              <button onClick={decrementQuantity} className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary transition-colors">
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-lg font-bold w-8 text-center">{quantity}</span>
              <button onClick={incrementQuantity} className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary transition-colors">
                <Plus className="h-4 w-4" />
              </button>
            </div>


            {/* Add to Bag Button */}
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }} 
              onClick={handleAddToBag} 
              className="w-full py-4 lg:py-5 text-lg lg:text-xl tracking-[0.2em] uppercase font-medium mb-8 rounded-full bg-white/5 backdrop-blur-sm text-[#7f4721] border-2 border-[#7f4721]/70 transition-all duration-500 hover:border-[#7f4721] hover:bg-[#7f4721]/5 hover:shadow-[0_0_25px_rgba(127,71,33,0.2)] hover:tracking-[0.25em] active:bg-[#7f4721]/10 active:border-[#7f4721]"
            >
              {t('products.addToBag')}
            </motion.button>

            {/* Divider */}
            <div className="w-full h-px bg-border mb-6" />

            {/* Accordion Sections */}
            {(() => {
            const productDesc = handle ? getProductDescription(handle, isRTL ? 'ar' : 'en') : null;
            const isDiscovery = handle ? isDiscoverySet(handle) : false;
            return <Accordion type="single" collapsible className="mb-8">
                  <AccordionItem value="description" className="border-b border-border">
                    <AccordionTrigger className="text-lg tracking-[0.15em] uppercase py-5 hover:no-underline">
                      {t('products.productDescription')}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6">
                      <div className="space-y-6">
                        {/* Tagline */}
                        <p className="text-lg lg:text-xl leading-relaxed text-foreground font-bold italic">
                          {productDesc?.tagline || (isRTL ? `"${product.node.title}" — عطر يتجاوز حدود الزمان والمكان.` : `"${product.node.title}" — A fragrance that transcends time and space.`)}
                        </p>
                        
                        {/* Decorative Divider */}
                        <div className="flex items-center gap-4 py-2">
                          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                          <span className="text-primary text-xl">◆</span>
                          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                        </div>

                        {/* Main Description */}
                        <div className="text-base lg:text-lg leading-[1.8] text-muted-foreground whitespace-pre-line">
                          {productDesc?.description || (isRTL ? `استمتع برحلة حسية استثنائية مع ${product.node.title}، حيث تتناغم أرقى المكونات الطبيعية لتخلق تجربة عطرية لا تُنسى.` : `Embark on an extraordinary sensory journey with ${product.node.title}, where the finest natural ingredients harmonize to create an unforgettable olfactory experience.`)}
                        </div>

                        {/* Notes Section */}
                        {productDesc?.notes && !isDiscovery && (
                          <div className="pt-6">
                            <h4 className="text-sm tracking-[0.2em] uppercase text-primary/80 mb-3">
                              {isRTL ? 'المكونات' : 'Notes'}
                            </h4>
                            <p className="text-base leading-relaxed text-muted-foreground">
                              {productDesc.notes}
                            </p>
                          </div>
                        )}

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                          {isDiscovery && productDesc?.features ? productDesc.features.map((feature, idx) => <div key={idx} className="text-center p-4 border border-primary/20 bg-muted/10 hover:border-primary/40 transition-colors">
                                <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                                  {feature.label}
                                </span>
                              </div>) : <>
                              <div className="text-center p-4 border border-primary/20 bg-muted/10 hover:border-primary/40 transition-colors">
                                <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                                  {isRTL ? 'مكونات طبيعية' : 'Natural Ingredients'}
                                </span>
                              </div>
                              <div className="text-center p-4 border border-primary/20 bg-muted/10 hover:border-primary/40 transition-colors">
                                <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                                  {isRTL ? 'ثبات طويل' : 'Long Lasting'}
                                </span>
                              </div>
                              <div className="text-center p-4 border border-primary/20 bg-muted/10 hover:border-primary/40 transition-colors">
                                <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                                  {isRTL ? 'تغليف فاخر' : 'Luxury Packaging'}
                                </span>
                              </div>
                              <div className="text-center p-4 border border-primary/20 bg-muted/10 hover:border-primary/40 transition-colors">
                                <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                                  {isRTL ? 'شحن مجاني عالمي' : 'Free Worldwide Shipping'}
                                </span>
                              </div>
                            </>}
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>;
          })()}

          </motion.div>
        </div>

        {/* The Collection Section */}
        {suggestedProducts.length > 0 && <section className="products-section">
            {/* Section Title */}
            <div className="products-header flex-col items-start">
              <h2 className="products-title text-base tracking-[0.2em] uppercase font-normal">
                {isRTL ? 'قد يعجبك أيضاً :' : 'You may also like these :'}
              </h2>
            </div>

            {/* Products Grid - Only 2 Recommended Products */}
            <ul className="products-grid products-grid-2">
              {suggestedProducts.slice(0, 2).map((suggestedProduct, index) => {
            const hoverImage = suggestedProduct.node.images.edges[1]?.node.url;
            return <motion.li key={suggestedProduct.node.id} initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.075,
              ease: [0, 0, 0.3, 1]
            }} onClick={() => navigate(`/product/${suggestedProduct.node.handle}`)} className="product-card-item cursor-pointer" onMouseEnter={e => {
              const img = e.currentTarget.querySelector('.product-image') as HTMLImageElement;
              const hoverImg = e.currentTarget.querySelector('.product-image-hover') as HTMLImageElement;
              if (img && hoverImg) {
                img.style.opacity = '0';
                hoverImg.style.opacity = '1';
              }
            }} onMouseLeave={e => {
              const img = e.currentTarget.querySelector('.product-image') as HTMLImageElement;
              const hoverImg = e.currentTarget.querySelector('.product-image-hover') as HTMLImageElement;
              if (img && hoverImg) {
                img.style.opacity = '1';
                hoverImg.style.opacity = '0';
              }
            }}>
                    <div className="product-card-inner">
                      <div className="product-card-content">
                        {/* Image Container */}
                        <div className="product-image-container">
                          <div className="product-image-wrapper">
                            <div className="product-image-inner">
                              {/* Primary Image */}
                              <img src={suggestedProduct.node.images.edges[0]?.node.url} alt={suggestedProduct.node.title} className="product-image" loading="lazy" />
                              
                              {/* Hover Image */}
                              {hoverImage && <img src={hoverImage} alt={`${suggestedProduct.node.title} packaging`} className="product-image product-image-hover" loading="lazy" />}
                            </div>
                          </div>
                        </div>

                        {/* Product Info - Bottom */}
                        <div className="product-info">
                          <div className="product-info-inner">
                            <h3 className="product-title">{suggestedProduct.node.title}</h3>
                            <div className="product-price-wrapper">
                              <span className="product-price">
                                {formatMoney(
                                  suggestedProduct.node.priceRange.minVariantPrice.amount,
                                  suggestedProduct.node.priceRange.minVariantPrice.currencyCode,
                                  language
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.li>;
          })}
            </ul>
          </section>}
      </main>

      <Footer />
    </div>;
};
export default ProductDetail;