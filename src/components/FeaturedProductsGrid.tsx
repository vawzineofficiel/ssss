import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchShopifyProducts, ShopifyProduct } from '@/lib/shopify';
import { useLanguage } from '@/contexts/LanguageContext';
import { getOfficialPrice } from '@/data/officialPrices';
import { useGeolocation } from '@/hooks/useGeolocation';
import { formatMoney } from '@/lib/money';

// Homepage-specific images for Best Sellers section
import gccHomepage from '@/assets/products/gcc-homepage.png';
import vidaHomepage from '@/assets/products/vida-homepage.png';
import eliteHomepage from '@/assets/products/elite-homepage.png';
import highnessHomepage from '@/assets/products/highness-homepage.png';

// Hover images (product boxes)
import gccHover from '@/assets/products/gcc-hover.png';
import vidaHover from '@/assets/products/vida-hover.png';
import eliteHover from '@/assets/products/elite-hover.png';
import highnessHover from '@/assets/products/highness-hover.png';

const homepageImages: Record<string, string> = {
  'gcc-signature': gccHomepage,
  'vida': vidaHomepage,
  'elite': eliteHomepage,
  'highness': highnessHomepage,
};

const hoverImages: Record<string, string> = {
  'gcc-signature': gccHover,
  'vida': vidaHover,
  'elite': eliteHover,
  'highness': highnessHover,
};

interface Product {
  id: string;
  handle: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  isSignature?: boolean;
  isUnisex?: boolean;
  shopifyProduct: ShopifyProduct;
}
interface FeaturedProductsGridProps {
  onProductClick?: (productHandle: string) => void;
}

// Product Card Component - SUQA OUD Style - Responsive with mobile optimization
interface ProductCardProps {
  product: Product;
  index: number;
  totalProducts: number;
  onClick: () => void;
}

const ProductCard = React.forwardRef<HTMLLIElement, ProductCardProps>(({
  product,
  index,
  totalProducts,
  onClick
}, ref) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { t } = useLanguage();
  
  // Detect mobile for reduced animations
  const isMobile = useMemo(() => typeof window !== 'undefined' && window.innerWidth < 768, []);

  return (
    <motion.li 
      ref={ref}
      initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: isMobile ? 0.25 : 0.6,
        delay: isMobile ? 0 : index * 0.075,
        ease: [0, 0, 0.3, 1]
      }} 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)} 
      onClick={onClick} 
      className="product-card-item cursor-pointer" 
      style={{
        '--card-index': index,
        '--total-products': totalProducts
      } as React.CSSProperties}
    >
      <div className="product-card-inner">
        <div className="product-card-content">
          {/* Signature Badge - فقط لـ GCC */}
          {product.isSignature && <span className="product-badge">Signature</span>}
          
          {/* Unisex Badge - لجميع المنتجات */}
          {product.isUnisex && <span className="product-badge-unisex">Unisex</span>}

          {/* Image Container */}
          <div className="product-image-container">
            <div className="product-image-wrapper">
              <div className="product-image-inner">
                {/* Image Skeleton */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-100 animate-pulse" />
                )}
                
                {/* Primary Image */}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-image" 
                  style={{ opacity: isHovered && product.hoverImage ? 0 : 1 }} 
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                />
                
                {/* Hover Image - Skip on mobile since hover doesn't exist */}
                {product.hoverImage && !isMobile && (
                  <img 
                    src={product.hoverImage} 
                    alt={`${product.name} packaging`} 
                    className="product-image product-image-hover" 
                    style={{ opacity: isHovered ? 1 : 0 }} 
                    loading="lazy"
                    decoding="async"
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
  );
});

ProductCard.displayName = 'ProductCard';
const FeaturedProductsGrid = ({
  onProductClick
}: FeaturedProductsGridProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { countryCode } = useGeolocation();
  const { t, language } = useLanguage();

  // Only show these 4 products in this section
  const featuredProductHandles = ['gcc-signature', 'vida', 'elite', 'highness'];
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const shopifyProducts = await fetchShopifyProducts(10, countryCode);
        // Filter to only show the 4 featured products
        const filteredProducts = shopifyProducts.filter((p: ShopifyProduct) => featuredProductHandles.includes(p.node.handle.toLowerCase()));
        const formattedProducts: Product[] = filteredProducts.map((p: ShopifyProduct) => {
          const handle = p.node.handle.toLowerCase();
          const officialPrice = getOfficialPrice(handle);
          const marketCurrency = p.node.priceRange.minVariantPrice.currencyCode;
          const priceAmount =
            marketCurrency === 'AED' && officialPrice
              ? officialPrice
              : p.node.priceRange.minVariantPrice.amount;
          return {
            id: p.node.id,
            handle: p.node.handle,
            name: handle === 'gcc-signature' ? 'GCC' : p.node.title,
            price: formatMoney(priceAmount, marketCurrency, language),
            image: homepageImages[handle] || p.node.images.edges[0]?.node.url || '',
            hoverImage: hoverImages[handle] || p.node.images.edges[1]?.node.url,
            isSignature: handle === 'gcc-signature',
            isUnisex: true,
            shopifyProduct: p
          };
        });
        // Sort to maintain order: Privilege, Vida, Elite, Highness
        formattedProducts.sort((a, b) => {
          const aIndex = featuredProductHandles.indexOf(a.handle.toLowerCase());
          const bIndex = featuredProductHandles.indexOf(b.handle.toLowerCase());
          return aIndex - bIndex;
        });
        setProducts(formattedProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [countryCode]);
  const handleProductClick = (handle: string) => {
    if (onProductClick) {
      onProductClick(handle);
    }
    navigate(`/product/${handle}`);
  };
  if (loading) {
    return <section className="products-section products-section-loading">
        <p className="products-loading-text">{t('common.loading')}</p>
      </section>;
  }
  if (products.length === 0) {
    return <section className="products-section products-section-empty">
        <p className="products-loading-text">{t('search.noResults')}</p>
      </section>;
  }
  return <section className="products-section">
      {/* Section Title */}
      <div className="products-header">
        <h2 className="products-title sm:text-base md:text-lg tracking-wider uppercase text-center text-2xl">BEST SELLERS</h2>
      </div>

      {/* Products Grid */}
      <ul className="products-grid">
        {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} totalProducts={products.length} onClick={() => handleProductClick(product.handle)} />)}
      </ul>
    </section>;
};
export default FeaturedProductsGrid;