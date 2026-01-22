import { useMemo, useState } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useAllCountries } from "@/hooks/useAllCountries";
import { useShopifyLocalization } from "@/hooks/useShopifyLocalization";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

function getCountryFlag(countryCode: string): string {
  try {
    const codePoints = countryCode
      .toUpperCase()
      .split("")
      .map((char) => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  } catch {
    return "";
  }
}

export default function CountryCurrencyDropdown() {
  const { language, isRTL } = useLanguage();
  const { countryCode, flag, setCountry } = useGeolocation();

  const { data: localization, isLoading: isLocalizationLoading } =
    useShopifyLocalization(countryCode);
  const marketCurrencyCode = localization?.currencyIsoCode;

  const { data: countries, isLoading: isCountriesLoading } = useAllCountries();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const list = countries || [];
    const query = q.trim().toLowerCase();
    if (!query) return list;
    return list.filter((c) => {
      const name = (language === "ar" ? c.nameAr || c.nameEn : c.nameEn).toLowerCase();
      return name.includes(query) || c.code.toLowerCase().includes(query);
    });
  }, [countries, language, q]);

  const displayCurrency = marketCurrencyCode || "…";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="group flex items-center gap-2"
          aria-label="Select country and currency"
        >
          {isLocalizationLoading ? (
            <div className="w-8 h-8 rounded-full bg-muted/50 animate-pulse" />
          ) : (
            <>
              <span
                className="text-3xl sm:text-4xl transition-transform duration-300 group-hover:scale-110"
                role="img"
                aria-label={`Flag of ${countryCode}`}
              >
                {flag}
              </span>
              <span className="text-xs sm:text-sm font-medium px-2 py-1 rounded-full bg-muted text-foreground border border-border">
                {displayCurrency}
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={isRTL ? "start" : "end"}
        className="w-[320px] p-3"
      >
        <div className="space-y-2">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={language === "ar" ? "ابحث عن دولة..." : "Search countries..."}
            dir={isRTL ? "rtl" : "ltr"}
            className="h-10"
          />

          <ScrollArea className="h-[320px]">
            {isCountriesLoading ? (
              <div className="flex items-center justify-center py-10 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="ms-2 text-sm">{language === "ar" ? "جاري التحميل" : "Loading"}</span>
              </div>
            ) : (
              <div className="p-1">
                {filtered.map((c) => {
                  const name = language === "ar" ? c.nameAr || c.nameEn : c.nameEn;
                  const selected = c.code === countryCode;
                  return (
                    <DropdownMenuItem
                      key={c.code}
                      className={`flex items-center gap-3 rounded-md px-2 py-2 ${
                        selected ? "bg-accent" : ""
                      }`}
                      onSelect={() => {
                        setCountry(c.code, name);
                      }}
                    >
                      <span className="text-xl" aria-hidden>
                        {getCountryFlag(c.code)}
                      </span>
                      <span className={`flex-1 text-sm ${isRTL ? "text-right" : "text-left"}`}
                      >
                        {name}
                      </span>
                      <span className="text-xs text-muted-foreground">{c.code}</span>
                      {selected && <Check className="h-4 w-4" />}
                    </DropdownMenuItem>
                  );
                })}

                {filtered.length === 0 && (
                  <div className="py-10 text-center text-sm text-muted-foreground">
                    {language === "ar" ? "لا توجد نتائج" : "No results"}
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {language === "ar"
              ? "قد تعود بعض الدول بعملة المتجر الأساسية إذا لم تكن مدعومة في Shopify Markets."
              : "Some countries may fall back to your store’s base currency if not supported by Shopify Markets."}
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
