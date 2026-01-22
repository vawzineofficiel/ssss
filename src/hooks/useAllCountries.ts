import { useQuery } from "@tanstack/react-query";

export type CountryListItem = {
  code: string; // ISO-3166 alpha-2
  nameEn: string;
  nameAr?: string;
};

async function fetchAllCountries(): Promise<CountryListItem[]> {
  // Rest Countries: public, no key required
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=cca2,name,translations",
    {
      headers: { Accept: "application/json" },
    },
  );

  if (!res.ok) throw new Error(`Failed to load countries: ${res.status}`);

  const data = (await res.json()) as Array<{
    cca2?: string;
    name?: { common?: string };
    translations?: { ara?: { common?: string } };
  }>;

  return data
    .map((c) => {
      const code = (c.cca2 || "").toUpperCase();
      const nameEn = c.name?.common || code;
      const nameAr = c.translations?.ara?.common;
      return { code, nameEn, nameAr };
    })
    .filter((c) => /^[A-Z]{2}$/.test(c.code))
    .sort((a, b) => a.nameEn.localeCompare(b.nameEn));
}

export function useAllCountries() {
  return useQuery({
    queryKey: ["all-countries"],
    queryFn: fetchAllCountries,
    staleTime: 1000 * 60 * 60 * 24, // 24h
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7d
  });
}
