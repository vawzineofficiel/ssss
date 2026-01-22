import { useQuery } from "@tanstack/react-query";
import { fetchShopifyLocalization } from "@/lib/shopify";

export function useShopifyLocalization(countryCode?: string) {
  return useQuery({
    queryKey: ["shopify-localization", countryCode || ""],
    queryFn: () => fetchShopifyLocalization(countryCode),
    staleTime: 1000 * 60 * 10, // 10m
  });
}
