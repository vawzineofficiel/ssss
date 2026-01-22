/**
 * Shopify Storefront API Integration
 * Real Shopify integration with fallback to local products
 */

import { toast } from 'sonner';
import { productsDatabase, ProductData, getProductByHandle as getLocalProduct } from '@/data/productsDatabase';
import { productImages, getMainImage, getHomepageImage, getHoverImage, getGalleryImages } from '@/data/productImages';

// Shopify API Configuration - NEW STORE
const SHOPIFY_API_VERSION = '2025-07';
const SHOPIFY_STORE_PERMANENT_DOMAIN = 'my-first-repo-avh7m.myshopify.com';
const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
const SHOPIFY_STOREFRONT_TOKEN = '97610b8f6cea22a1bb0f27bdf4c9d46a';

// ShopifyProduct interface
export interface ShopifyProduct {
  node: {
    id: string;
    handle: string;
    title: string;
    description: string;
    descriptionHtml?: string;
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
          altText: string | null;
        };
      }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: {
            amount: string;
            currencyCode: string;
          };
          availableForSale: boolean;
          selectedOptions: Array<{
            name: string;
            value: string;
          }>;
        };
      }>;
    };
    options?: Array<{
      name: string;
      values: string[];
    }>;
  };
  homepageImage?: string;
  hoverImage?: string;
}

// Localization (Shopify Markets currency by country)
export interface ShopifyLocalization {
  countryIsoCode: string;
  currencyIsoCode: string;
}

// GraphQL Queries
// NOTE: We rely on Shopify Markets via @inContext(country: $country)
const STOREFRONT_PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String, $country: CountryCode) @inContext(country: $country) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          description
          handle
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 5) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                availableForSale
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
          options {
            name
            values
          }
        }
      }
    }
  }
`;

const STOREFRONT_PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!, $country: CountryCode) @inContext(country: $country) {
    productByHandle(handle: $handle) {
      id
      title
      description
      descriptionHtml
      handle
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
      options {
        name
        values
      }
    }
  }
`;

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

const LOCALIZATION_QUERY = `
  query Localization($country: CountryCode) @inContext(country: $country) {
    localization {
      country {
        isoCode
        currency {
          isoCode
        }
      }
    }
  }
`;

// Storefront API helper function with timeout and retry
async function storefrontApiRequest(
  query: string, 
  variables: Record<string, unknown> = {},
  retries: number = 2,
  timeoutMs: number = 12000
): Promise<unknown> {
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    
    try {
      const response = await fetch(SHOPIFY_STOREFRONT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
        },
        body: JSON.stringify({ query, variables }),
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);

      if (response.status === 402) {
        toast.error("Shopify: Payment required", {
          description: "Shopify API access requires an active billing plan.",
        });
        throw new Error('Payment required');
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.errors) {
        throw new Error(`Shopify API Error: ${data.errors.map((e: { message: string }) => e.message).join(', ')}`);
      }

      return data;
    } catch (error) {
      clearTimeout(timeoutId);
      lastError = error as Error;
      
      // Don't retry on abort (timeout) or non-network errors
      if ((error as Error).name === 'AbortError') {
        console.warn(`Shopify API timeout (attempt ${attempt + 1}/${retries + 1})`);
        if (attempt === retries) {
          toast.error('Connection timeout', {
            description: 'Please check your internet connection and try again.',
          });
        }
      } else if (attempt < retries) {
        // Wait before retry (400ms, then 1000ms)
        await new Promise(resolve => setTimeout(resolve, attempt === 0 ? 400 : 1000));
        continue;
      }
      
      if (attempt === retries) {
        throw lastError;
      }
    }
  }
  
  throw lastError || new Error('Unknown error');
}

// Check if Shopify is configured
export const isShopifyConfigured = (): boolean => {
  return Boolean(SHOPIFY_STOREFRONT_TOKEN && SHOPIFY_STORE_PERMANENT_DOMAIN);
};

type CountryCode = string; // Shopify expects ISO country code, e.g. "AE", "US", "JO"

// Convert local ProductData to ShopifyProduct format
const localToShopifyProduct = (data: ProductData): ShopifyProduct => {
  const images = getGalleryImages(data.handle);
  const mainImage = getMainImage(data.handle) || images[0] || '';

  return {
    node: {
      id: `local-${data.handle}`,
      handle: data.handle,
      title: data.name.en,
      description: data.description.en.description,
      descriptionHtml: `<p>${data.description.en.description}</p>`,
      priceRange: {
        minVariantPrice: {
          amount: data.price.toString(),
          currencyCode: data.currency,
        },
      },
      images: {
        edges: images.map((img, index) => ({
          node: {
            url: index === 0 ? mainImage : img,
            altText: data.name.en,
          },
        })),
      },
      variants: {
        edges: [{
          node: {
            id: `local-variant-${data.handle}`,
            title: 'Default Title',
            price: {
              amount: data.price.toString(),
              currencyCode: data.currency,
            },
            availableForSale: true,
            selectedOptions: [],
          },
        }],
      },
    },
    homepageImage: getHomepageImage(data.handle),
    hoverImage: getHoverImage(data.handle),
  };
};

// Fetch products from Shopify API, fallback to local if empty
export const fetchShopifyProducts = async (
  limit: number = 50,
  countryCode?: CountryCode
): Promise<ShopifyProduct[]> => {
  try {
    const data = await storefrontApiRequest(STOREFRONT_PRODUCTS_QUERY, {
      first: limit,
      country: countryCode || null,
    }) as {
      data: { products: { edges: Array<{ node: ShopifyProduct['node'] }> } }
    };

    const shopifyProducts = data.data.products.edges;

    // If Shopify has products, return them
    if (shopifyProducts.length > 0) {
      return shopifyProducts.map(edge => ({
        node: edge.node,
        homepageImage: undefined,
        hoverImage: undefined,
      }));
    }

    // Fallback to local products if Shopify is empty
    console.log('No Shopify products found, using local products');
    const coreProducts = productsDatabase.filter(p => p.isCore);
    return coreProducts.map(localToShopifyProduct);
  } catch (error) {
    console.error('Error fetching from Shopify, falling back to local:', error);
    const coreProducts = productsDatabase.filter(p => p.isCore);
    return coreProducts.map(localToShopifyProduct);
  }
};

export const fetchShopifyLocalization = async (
  countryCode?: CountryCode
): Promise<ShopifyLocalization | null> => {
  try {
    const data = await storefrontApiRequest(LOCALIZATION_QUERY, {
      country: countryCode || null,
    }) as {
      data?: {
        localization?: {
          country?: {
            isoCode?: string;
            currency?: { isoCode?: string };
          };
        };
      };
    };

    const iso = data?.data?.localization?.country?.isoCode;
    const currency = data?.data?.localization?.country?.currency?.isoCode;
    if (!iso || !currency) return null;

    return { countryIsoCode: iso, currencyIsoCode: currency };
  } catch (error) {
    console.error("Error fetching Shopify localization:", error);
    return null;
  }
};

// Fetch a single product by handle
export const fetchProductByHandle = async (
  handle: string,
  countryCode?: CountryCode
): Promise<ShopifyProduct | null> => {
  try {
    const data = await storefrontApiRequest(STOREFRONT_PRODUCT_BY_HANDLE_QUERY, {
      handle,
      country: countryCode || null,
    }) as {
      data: { productByHandle: ShopifyProduct['node'] | null }
    };

    if (data.data.productByHandle) {
      return {
        node: data.data.productByHandle,
        homepageImage: undefined,
        hoverImage: undefined,
      };
    }

    // Fallback to local product
    const localProduct = getLocalProduct(handle);
    if (localProduct) {
      return localToShopifyProduct(localProduct);
    }

    return null;
  } catch (error) {
    console.error('Error fetching product from Shopify:', error);
    const localProduct = getLocalProduct(handle);
    if (localProduct) {
      return localToShopifyProduct(localProduct);
    }
    return null;
  }
};

// Search products
export const searchProducts = async (
  query: string,
  countryCode?: CountryCode
): Promise<ShopifyProduct[]> => {
  try {
    const data = await storefrontApiRequest(STOREFRONT_PRODUCTS_QUERY, {
      first: 20,
      query: `title:*${query}*`,
      country: countryCode || null,
    }) as { data: { products: { edges: Array<{ node: ShopifyProduct['node'] }> } } };

    const shopifyProducts = data.data.products.edges;

    if (shopifyProducts.length > 0) {
      return shopifyProducts.map(edge => ({
        node: edge.node,
        homepageImage: undefined,
        hoverImage: undefined,
      }));
    }

    // Fallback to local search
    const lowerQuery = query.toLowerCase();
    const matchingProducts = productsDatabase.filter(p =>
      p.name.en.toLowerCase().includes(lowerQuery) ||
      p.name.ar.includes(query) ||
      p.description.en.description.toLowerCase().includes(lowerQuery)
    );
    return matchingProducts.map(localToShopifyProduct);
  } catch (error) {
    console.error('Error searching Shopify:', error);
    const lowerQuery = query.toLowerCase();
    const matchingProducts = productsDatabase.filter(p =>
      p.name.en.toLowerCase().includes(lowerQuery) ||
      p.name.ar.includes(query)
    );
    return matchingProducts.map(localToShopifyProduct);
  }
};

// Create checkout using Storefront API - UNIFIED for all devices (NO WhatsApp fallback)
export const createShopifyCheckout = async (
  items: Array<{ variantId: string; quantity: number }>
): Promise<string | null> => {
  try {
    // Derive buyer country from the same cache used by useGeolocation (auto + manual override)
    // This ensures Shopify Markets uses the same currency in checkout.
    const buyerCountryCode: string | null = (() => {
      try {
        const raw = localStorage.getItem('suqa-country-v2');
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed?.data?.countryCode || null;
      } catch {
        return null;
      }
    })();

    // Check if using local variants - show error and prompt to refresh
    const hasLocalVariants = items.some(item => item.variantId.startsWith('local-variant-'));

    if (hasLocalVariants) {
      toast.error('Cart sync issue detected', {
        description: 'Please refresh the page and add items again for secure checkout.',
        duration: 5000,
      });
      console.error('Local variants detected in cart - user needs to refresh');
      return null;
    }

    // Use Shopify Storefront API for checkout
    const lines = items.map(item => ({
      quantity: item.quantity,
      merchandiseId: item.variantId,
    }));

    const data = await storefrontApiRequest(CART_CREATE_MUTATION, {
      input: {
        lines,
        buyerIdentity: buyerCountryCode ? { countryCode: buyerCountryCode } : undefined,
      },
    }) as {
      data: {
        cartCreate: {
          cart: { checkoutUrl: string } | null;
          userErrors: Array<{ message: string }>;
        };
      };
    };

    if (data.data.cartCreate.userErrors.length > 0) {
      const errorMsg = data.data.cartCreate.userErrors.map(e => e.message).join(', ');
      console.error('Shopify cart errors:', errorMsg);
      toast.error('Checkout error', {
        description: 'Unable to create checkout. Please try again.',
        duration: 4000,
      });
      return null;
    }

    const checkoutUrl = data.data.cartCreate.cart?.checkoutUrl;
    if (!checkoutUrl) {
      console.error('No checkout URL returned from Shopify');
      toast.error('Checkout unavailable', {
        description: 'Please try again or contact us for assistance.',
        duration: 4000,
      });
      return null;
    }


    // Note: Shopify may return different checkoutUrl formats (e.g., /cart/c/...).
    // We trust Shopify's checkoutUrl and only ensure the channel parameter is set.


    // Add channel parameter for proper checkout
    const url = new URL(checkoutUrl);
    url.searchParams.set('channel', 'online_store');
    return url.toString();
  } catch (error) {
    console.error('Error creating checkout:', error);
    toast.error('Checkout failed', {
      description: 'Please try again. If the issue persists, contact us.',
      duration: 5000,
    });
    return null;
  }
};
