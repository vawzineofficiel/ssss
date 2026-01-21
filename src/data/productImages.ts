/**
 * Central Product Images Registry
 * Single source of truth for all product images
 */

// Main product images
import gccMain from '@/assets/products/gcc-main-new.png';
import gccHomepage from '@/assets/products/gcc-homepage.png';
import gccHover from '@/assets/products/gcc-hover.png';

import gccFullSet from '@/assets/products/gcc-full-set.png';
import gccOpenBox from '@/assets/products/gcc-open-box.png';
import gccBoxBottleOud from '@/assets/products/gcc-box-bottle-oud.jpg';
import gccGoldenRocks from '@/assets/products/gcc-golden-rocks.jpg';
import gccOudWood1 from '@/assets/products/gcc-oud-wood-1.jpg';
import gccOudWood2 from '@/assets/products/gcc-oud-wood-2.jpg';
import gccSandSmoke from '@/assets/products/gcc-sand-smoke.jpg';

import highness from '@/assets/products/highness.png';
import highnessHomepage from '@/assets/products/highness-homepage.png';
import highnessHover from '@/assets/products/highness-hover.png';
import highnessWithBox from '@/assets/products/highness-with-box.png';
import highnessFullSet from '@/assets/products/highness-full-set.png';
import highnessOpenBox from '@/assets/products/highness-open-box.png';
import highnessDesertCamels from '@/assets/products/highness-desert-camels.jpg';
import highnessOudWood1 from '@/assets/products/highness-oud-wood-1.jpg';
import highnessOudWood2 from '@/assets/products/highness-oud-wood-2.jpg';

import elite from '@/assets/products/elite.png';
import eliteHomepage from '@/assets/products/elite-homepage.png';
import eliteHover from '@/assets/products/elite-hover.png';
import eliteWithBox from '@/assets/products/elite-with-box.png';
import eliteFullSet from '@/assets/products/elite-full-set.png';
import eliteOpenBox from '@/assets/products/elite-open-box.png';
import eliteDesertSand from '@/assets/products/elite-desert-sand.jpg';
import eliteOudPieces from '@/assets/products/elite-oud-pieces.jpg';
import eliteOudWood1 from '@/assets/products/elite-oud-wood-1.jpg';
import eliteOudWood2 from '@/assets/products/elite-oud-wood-2.jpg';
import eliteSunsetPedestal from '@/assets/products/elite-sunset-pedestal.jpg';

import vida from '@/assets/products/vida.png';
import vidaHomepage from '@/assets/products/vida-homepage.png';
import vidaHover from '@/assets/products/vida-hover.png';
import vidaWithBox from '@/assets/products/vida-with-box.png';
import vidaFullSet from '@/assets/products/vida-full-set.png';
import vidaOpenBox from '@/assets/products/vida-open-box.png';
import vidaDesertCamels from '@/assets/products/vida-desert-camels.jpg';
import vidaOudWood from '@/assets/products/vida-oud-wood.jpg';
import vidaRoses from '@/assets/products/vida-roses.jpg';
import vidaSunsetRocks from '@/assets/products/vida-sunset-rocks.jpg';

import royal from '@/assets/products/royal.png';
import royalWithBox from '@/assets/products/royal-with-box.png';
import royalFullSet from '@/assets/products/royal-full-set.png';
import royalOpenBox from '@/assets/products/royal-open-box.png';
import royalDesertSunset1 from '@/assets/products/royal-desert-sunset-1.jpg';
import royalDesertSunset2 from '@/assets/products/royal-desert-sunset-2.jpg';
import royalOudWood1 from '@/assets/products/royal-oud-wood-1.jpg';
import royalOudWood2 from '@/assets/products/royal-oud-wood-2.jpg';

import privilege from '@/assets/products/privilege.png';
import privilegeWithBox from '@/assets/products/privilege-with-box.png';
import privilegeFullSet from '@/assets/products/privilege-full-set.png';
import privilegeOpenBox from '@/assets/products/privilege-open-box.png';
import privilegeDesert from '@/assets/products/privilege-desert.jpg';
import privilegeOudTree from '@/assets/products/privilege-oud-tree.png';
import privilegeOudWood1 from '@/assets/products/privilege-oud-wood-1.jpg';
import privilegeOudWood2 from '@/assets/products/privilege-oud-wood-2.jpg';
import privilegeSpray from '@/assets/products/privilege-spray.jpg';

import discoverySet from '@/assets/products/discovery-set.png';
import discoverySetWithBox from '@/assets/products/discovery-set-with-box.png';
import discoverySetOpenBox from '@/assets/products/discovery-set-open-box.png';
import discoverySetBox from '@/assets/products/discovery-set-box.png';
import discoverySetAllBoxes from '@/assets/products/discovery-set-all-boxes.png';
import discoverySetBottlesOud from '@/assets/products/discovery-set-bottles-oud.jpg';
import discoverySetCloseup from '@/assets/products/discovery-set-closeup.jpg';
import discoverySetDesert from '@/assets/products/discovery-set-desert.jpg';
import discoverySetOudWood1 from '@/assets/products/discovery-set-oud-wood-1.png';
import discoverySetOudWood2 from '@/assets/products/discovery-set-oud-wood-2.jpg';

export interface ProductImageSet {
  main: string;
  homepage?: string;
  hover?: string;
  gallery: string[];
}

export const productImages: Record<string, ProductImageSet> = {
  'gcc-signature': {
    main: gccMain,
    homepage: gccHomepage,
    hover: gccHover,
    gallery: [gccMain, gccFullSet, gccOpenBox, gccBoxBottleOud, gccGoldenRocks, gccOudWood1, gccOudWood2, gccSandSmoke],
  },
  highness: {
    main: highness,
    homepage: highnessHomepage,
    hover: highnessHover,
    gallery: [highness, highnessWithBox, highnessFullSet, highnessOpenBox, highnessDesertCamels, highnessOudWood1, highnessOudWood2],
  },
  elite: {
    main: elite,
    homepage: eliteHomepage,
    hover: eliteHover,
    gallery: [elite, eliteWithBox, eliteFullSet, eliteOpenBox, eliteDesertSand, eliteOudPieces, eliteOudWood1, eliteOudWood2, eliteSunsetPedestal],
  },
  vida: {
    main: vida,
    homepage: vidaHomepage,
    hover: vidaHover,
    gallery: [vida, vidaWithBox, vidaFullSet, vidaOpenBox, vidaDesertCamels, vidaOudWood, vidaRoses, vidaSunsetRocks],
  },
  royal: {
    main: royal,
    homepage: royal,
    hover: royal,
    gallery: [royal, royalWithBox, royalFullSet, royalOpenBox, royalDesertSunset1, royalDesertSunset2, royalOudWood1, royalOudWood2],
  },
  privilege: {
    main: privilege,
    homepage: privilege,
    hover: privilege,
    gallery: [privilege, privilegeWithBox, privilegeFullSet, privilegeOpenBox, privilegeDesert, privilegeOudTree, privilegeOudWood1, privilegeOudWood2, privilegeSpray],
  },
  'discovery-set': {
    main: discoverySet,
    homepage: discoverySet,
    hover: discoverySet,
    gallery: [discoverySet, discoverySetWithBox, discoverySetOpenBox, discoverySetBox, discoverySetAllBoxes, discoverySetBottlesOud, discoverySetCloseup, discoverySetDesert, discoverySetOudWood1, discoverySetOudWood2],
  },
};

// Helper functions
export const getProductImages = (handle: string): ProductImageSet | null => {
  return productImages[handle.toLowerCase()] ?? null;
};

export const getMainImage = (handle: string): string | null => {
  return productImages[handle.toLowerCase()]?.main ?? null;
};

export const getHomepageImage = (handle: string): string | null => {
  const images = productImages[handle.toLowerCase()];
  return images?.homepage ?? images?.main ?? null;
};

export const getHoverImage = (handle: string): string | null => {
  const images = productImages[handle.toLowerCase()];
  return images?.hover ?? images?.main ?? null;
};

export const getGalleryImages = (handle: string): string[] => {
  return productImages[handle.toLowerCase()]?.gallery ?? [];
};
