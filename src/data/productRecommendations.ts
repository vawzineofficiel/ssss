/**
 * Dynamic Product Recommendations System
 * Randomly selects 2 products for each page visit
 * Creates a varied shopping experience
 */

// All available product handles
export const allProductHandles = [
  'gcc-signature',
  'highness',
  'royal',
  'elite',
  'vida',
  'privilege',
  'discovery-set'
];

/**
 * Get dynamic random recommendations for a product
 * Excludes the current product and returns 2 random products
 * @param currentHandle - Current product handle to exclude
 * @returns Array of 2 random product handles
 */
export const getDynamicRecommendations = (currentHandle: string): string[] => {
  // Filter out current product
  const availableProducts = allProductHandles.filter(
    h => h.toLowerCase() !== currentHandle.toLowerCase()
  );
  
  // Shuffle and pick 2 random products
  const shuffled = [...availableProducts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2);
};

// Keep for backward compatibility
export const getRecommendationsForProduct = getDynamicRecommendations;
