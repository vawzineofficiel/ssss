import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export interface Product {
  id?: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  variant?: string;
  isNew?: boolean;
}

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  animationDelay?: number;
  className?: string;
  isLast?: boolean;
}

const ProductCard = ({ 
  product, 
  onClick, 
  animationDelay = 0, 
  className = '',
  isLast = false 
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile on mount
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Calculate responsive height
  const cardHeight = isMobile ? '400px' : '598.992px';
  const minCardHeight = isMobile ? '380px' : '602px';
  const imageHeight = isMobile ? '400px' : '598.992px';

  return (
    <motion.div
      initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: isMobile ? 0.3 : 0.6, 
        delay: isMobile ? 0 : animationDelay,
        ease: [0, 0, 0.3, 1]
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={className}
      style={{
        width: '100%',
        maxWidth: '100%',
        borderWidth: '1.5px 0px 1.5px 1.5px',
        borderTopStyle: 'solid',
        borderBottomStyle: 'solid',
        borderLeftStyle: 'solid',
        borderTopColor: 'rgb(53, 53, 53)',
        borderBottomColor: 'rgb(53, 53, 53)',
        borderLeftColor: 'rgb(53, 53, 53)',
        borderRightStyle: isLast ? 'solid' : 'none',
        borderRightColor: isLast ? 'rgb(53, 53, 53)' : 'transparent',
        borderRightWidth: isLast ? '1.5px' : '0',
        background: '#F0EAE0',
        zIndex: 1,
        minHeight: minCardHeight,
        flexGrow: 1,
        flexShrink: 0,
        boxSizing: 'border-box',
        cursor: 'pointer',
      }}
    >
      <div 
        style={{
          color: 'rgba(18, 18, 18, 0.75)',
          height: cardHeight,
          position: 'relative',
          textDecoration: 'none',
          boxSizing: 'border-box',
        }}
      >
        <div 
          style={{
            display: 'flex',
            flexDirection: 'column',
            height: cardHeight,
            textDecoration: 'none',
            textAlign: 'left',
            boxSizing: 'border-box',
          }}
        >

          {/* Image Container */}
          <div 
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0)',
              height: cardHeight,
              minHeight: isMobile ? '320px' : '510px',
              width: '100%',
              position: 'relative',
              boxSizing: 'border-box',
              borderRadius: 0,
              display: 'flex',
              alignItems: 'stretch',
              color: 'rgba(18, 18, 18, 0.75)',
            }}
          >
            <div 
              style={{
                margin: 'auto',
                backgroundColor: '#F0EAE0',
                width: '100%',
                bottom: 0,
                position: 'absolute',
                top: 0,
                overflow: 'hidden',
                zIndex: 0,
                borderRadius: 0,
                boxSizing: 'border-box',
              }}
            >
              <div 
                style={{
                  width: '100%',
                  bottom: 0,
                  position: 'absolute',
                  top: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0)',
                  display: 'block',
                  overflow: 'hidden',
                  boxSizing: 'border-box',
                }}
              >
              {/* Image Skeleton/Placeholder */}
                {!imageLoaded && (
                  <div 
                    className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-100 animate-pulse"
                    style={{ zIndex: 1 }}
                  />
                )}
                
                {/* Primary Image - Optimized for performance */}
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                  style={{
                    objectFit: 'cover',
                    minWidth: '100%',
                    height: imageHeight,
                    objectPosition: '50% 50%',
                    width: '100%',
                    transition: 'opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    display: 'block',
                    maxWidth: '100%',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    boxSizing: 'border-box',
                    opacity: isHovered && product.hoverImage ? 0 : 1,
                  }}
                />
                
                {/* Hover Image - Lazy loaded */}
                {product.hoverImage && (
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} packaging`}
                    loading="lazy"
                    decoding="async"
                    style={{
                      objectFit: 'cover',
                      minWidth: '100%',
                      height: imageHeight,
                      objectPosition: '50% 50%',
                      width: '100%',
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                      display: 'block',
                      maxWidth: '100%',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      boxSizing: 'border-box',
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Product Info - Bottom */}
          <div 
            style={{
              position: 'absolute',
              width: '100%',
              bottom: 0,
              display: 'block',
              textAlign: 'center',
              textDecoration: 'none',
              padding: 0,
              flexGrow: 1,
              boxSizing: 'border-box',
            }}
          >
            <div 
              style={{
                paddingBottom: '27px',
                paddingTop: 0,
                backgroundColor: 'rgba(0, 0, 0, 0)',
                height: '97.0078px',
                paddingLeft: 0,
                paddingRight: 0,
                boxSizing: 'border-box',
              }}
            >
              <h3 
                style={{
                  fontSize: '18px',
                  fontFamily: 'Assistant, sans-serif',
                  color: 'rgb(0, 0, 0)',
                  lineHeight: '30px',
                  textTransform: 'uppercase',
                  padding: 0,
                  maxWidth: '80%',
                  margin: '0 auto',
                  whiteSpace: 'nowrap',
                  display: 'flow-root',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  marginTop: 0,
                  marginBottom: 0,
                  fontStyle: 'normal',
                  fontWeight: 400,
                  letterSpacing: '0.6px',
                  wordBreak: 'break-word',
                  boxSizing: 'border-box',
                }}
              >
                {product.name}
              </h3>

              <div 
                style={{
                  marginTop: '7px',
                  lineHeight: '22.4px',
                  color: 'rgb(18, 18, 18)',
                  boxSizing: 'border-box',
                }}
              >
                <div 
                  style={{
                    marginBottom: 0,
                    marginTop: 0,
                    fontSize: '16px',
                    letterSpacing: '1px',
                    lineHeight: '24px',
                    color: 'rgb(18, 18, 18)',
                    boxSizing: 'border-box',
                  }}
                >
                  <div 
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      verticalAlign: 'top',
                      boxSizing: 'border-box',
                    }}
                  >
                    <span 
                      style={{
                        paddingTop: '12px',
                        color: 'rgb(0, 0, 0)',
                        fontFamily: 'Assistant, sans-serif',
                        fontSize: '15px',
                        margin: 0,
                        fontWeight: 400,
                        lineHeight: '28px',
                        marginRight: 0,
                        display: 'inline-block',
                        boxSizing: 'border-box',
                      }}
                    >
                      {product.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
