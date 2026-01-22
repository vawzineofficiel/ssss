import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { fetchShopifyProducts } from '@/lib/shopify';
import { useLanguage } from '@/contexts/LanguageContext';
import { getOfficialPrice } from '@/data/officialPrices';
import { useGeolocation } from '@/hooks/useGeolocation';
import { formatMoney } from '@/lib/money';

// Import local images for consistent design
import privilege from '@/assets/products/privilege.png';
import privilegeWithBox from '@/assets/products/privilege-with-box.png';
import vida from '@/assets/products/vida.png';
import vidaWithBox from '@/assets/products/vida-with-box.png';
import elite from '@/assets/products/elite.png';
import eliteWithBox from '@/assets/products/elite-with-box.png';
import highness from '@/assets/products/highness.png';
import highnessWithBox from '@/assets/products/highness-with-box.png';
import royal from '@/assets/products/royal.png';
import royalWithBox from '@/assets/products/royal-with-box.png';
import gcc from '@/assets/products/gcc.png';
import gccWithBox from '@/assets/products/gcc-with-box.png';
import discoverySet from '@/assets/products/discovery-set.png';
import discoverySetWithBox from '@/assets/products/discovery-set-with-box.png';

// Local image mapping by product handle
const localImageMap: Record<string, {
  image: string;
  hoverImage: string;
}> = {
  'highness': {
    image: highness,
    hoverImage: highnessWithBox
  },
  'royal': {
    image: royal,
    hoverImage: royalWithBox
  },
  'gcc-signature': {
    image: gcc,
    hoverImage: gccWithBox
  },
  'discovery-set': {
    image: discoverySet,
    hoverImage: discoverySetWithBox
  },
  'privilege': {
    image: privilege,
    hoverImage: privilegeWithBox
  },
  'vida': {
    image: vida,
    hoverImage: vidaWithBox
  },
  'elite': {
    image: elite,
    hoverImage: eliteWithBox
  }
};

// Product order for carousel display
const productOrder = ['gcc-signature', 'highness', 'royal', 'elite', 'vida', 'privilege', 'discovery-set'];

interface CarouselProduct {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  isSignature?: boolean;
  isUnisex?: boolean;
  handle: string;
}

const Categories = () => {
  const navigate = useNavigate();
  const { t, isRTL, language } = useLanguage();
  const { countryCode } = useGeolocation();
  const [products, setProducts] = useState<CarouselProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const shopifyProducts = await fetchShopifyProducts(20, countryCode);
        const mappedProducts: CarouselProduct[] = productOrder.map(handle => {
          const shopifyProduct = shopifyProducts.find(p => p.node.handle === handle);
          if (!shopifyProduct) return null;
          const localImages = localImageMap[handle];
          const officialPrice = getOfficialPrice(handle);
          const marketCurrency = shopifyProduct.node.priceRange.minVariantPrice.currencyCode;
          const amount =
            marketCurrency === 'AED' && officialPrice
              ? officialPrice
              : shopifyProduct.node.priceRange.minVariantPrice.amount;
          const formattedPrice = formatMoney(amount, marketCurrency, language);
          return {
            id: handle,
            name: handle === 'gcc-signature' ? 'GCC' : shopifyProduct.node.title,
            price: formattedPrice,
            image: localImages?.image || shopifyProduct.node.images.edges[0]?.node.url || '',
            hoverImage: localImages?.hoverImage,
            isSignature: handle === 'gcc-signature',
            isUnisex: true,
            handle: handle
          };
        }).filter(Boolean) as CarouselProduct[];
        setProducts(mappedProducts);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [countryCode, language]);

  const handleProductClick = (product: CarouselProduct) => {
    navigate(`/product/${product.handle}`);
  };

  return (
    <>
      <Helmet>
        <title>{isRTL ? 'منتجاتنا | سوقا عود' : 'Our Products | SUQA OUD - Luxury Fragrances'}</title>
        <meta name="description" content="Discover our luxury fragrance collections. Browse all SUQA OUD perfumes and find your signature scent." />
        <link rel="canonical" href="https://suqaoud.com/categories" />
      </Helmet>

      <Header variant="solid" />

      <main className="min-h-screen pt-[var(--fixed-header-offset)] bg-[hsl(var(--products-surface))]" dir={isRTL ? 'rtl' : 'ltr'}>
        <section className="products-section">

          {/* Products Grid */}
          {loading ? (
            <div className="text-center py-20">
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-accent/60 font-body tracking-[0.3em] uppercase text-sm"
              >
                {isRTL ? 'جاري التحميل...' : 'Loading collection...'}
              </motion.div>
            </div>
          ) : products.length > 0 ? (
            <ul className="products-grid">
              {products.map((product, index) => (
                <motion.li
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.075,
                    ease: [0, 0, 0.3, 1]
                  }}
                  onClick={() => handleProductClick(product)}
                  className="product-card-item cursor-pointer"
                  onMouseEnter={e => {
                    const img = e.currentTarget.querySelector('.product-image:not(.product-image-hover)') as HTMLImageElement;
                    const hoverImg = e.currentTarget.querySelector('.product-image-hover') as HTMLImageElement;
                    if (img && hoverImg) {
                      img.style.opacity = '0';
                      hoverImg.style.opacity = '1';
                    }
                  }}
                  onMouseLeave={e => {
                    const img = e.currentTarget.querySelector('.product-image:not(.product-image-hover)') as HTMLImageElement;
                    const hoverImg = e.currentTarget.querySelector('.product-image-hover') as HTMLImageElement;
                    if (img && hoverImg) {
                      img.style.opacity = '1';
                      hoverImg.style.opacity = '0';
                    }
                  }}
                >
                  <div className="product-card-inner">
                    <div className="product-card-content">
                      {/* Signature Badge - Only for GCC */}
                      {product.isSignature && <span className="product-badge">Signature</span>}
                      
                      {/* Unisex Badge - All products */}
                      {product.isUnisex && <span className="product-badge-unisex">Unisex</span>}

                      {/* Image Container */}
                      <div className="product-image-container">
                        <div className="product-image-wrapper">
                          <div className="product-image-inner">
                            {/* Primary Image */}
                            <img
                              src={product.image}
                              alt={product.name}
                              className="product-image"
                              loading="lazy"
                            />

                            {/* Hover Image */}
                            {product.hoverImage && (
                              <img
                                src={product.hoverImage}
                                alt={`${product.name} packaging`}
                                className="product-image product-image-hover"
                                loading="lazy"
                              />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Product Info - Bottom */}
                      <div className="product-info">
                        <div className="product-info-inner">
                          <h3 className="product-title">{product.name}</h3>
                          <div className="product-price-wrapper">
                            <span className="product-price">{product.price}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.li>
              ))}
              {/* Empty cells to fill the grid - HIDDEN FOR NOW, UNCOMMENT WHEN NEEDED
              {(() => {
                const productCount = products.length;
                const remainder = productCount % 4;
                const emptyCells = remainder === 0 ? 0 : 4 - remainder;
                return Array.from({ length: emptyCells }).map((_, index) => (
                  <li
                    key={`empty-${index}`}
                    className="product-card-item"
                    style={{ cursor: 'default' }}
                  >
                    <div className="product-card-inner">
                      <div className="product-card-content" />
                    </div>
                  </li>
                ));
              })()}
              */}
            </ul>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground font-body tracking-wider">
                {isRTL ? 'لم يتم العثور على منتجات' : 'No products found'}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Categories;
