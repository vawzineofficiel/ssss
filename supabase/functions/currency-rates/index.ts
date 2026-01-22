import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Cache for exchange rates (1 hour)
let ratesCache: { data: Record<string, number>; timestamp: number } | null = null;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const FREECURRENCY_API_KEY = Deno.env.get("FREECURRENCY_API_KEY");
    
    if (!FREECURRENCY_API_KEY) {
      console.error("FREECURRENCY_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "Currency API not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check cache first
    if (ratesCache && Date.now() - ratesCache.timestamp < CACHE_DURATION) {
      console.log("Returning cached rates");
      return new Response(
        JSON.stringify({ rates: ratesCache.data, cached: true }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch fresh rates from FreeCurrencyAPI
    // Using USD as base, get all available currencies (don't specify currencies param to get all)
    const apiUrl = `https://api.freecurrencyapi.com/v1/latest?apikey=${FREECURRENCY_API_KEY}`;
    
    console.log("Fetching fresh rates from FreeCurrencyAPI...");
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("FreeCurrencyAPI error:", response.status, errorText);
      
      // Return cached data if available, even if expired
      if (ratesCache) {
        return new Response(
          JSON.stringify({ rates: ratesCache.data, cached: true, stale: true }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: "Failed to fetch exchange rates" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    
    console.log("API Response:", JSON.stringify(data));
    
    if (!data.data) {
      console.error("Invalid response from FreeCurrencyAPI:", data);
      return new Response(
        JSON.stringify({ error: "Invalid API response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Convert USD-based rates to AED-based rates
    // data.data contains rates like: 1 USD = X currency
    // We need: 1 AED = Y currency
    // AED is not in the free plan, use a fixed USD/AED rate (approximately 3.6725)
    const USD_TO_AED = 3.6725; // Fixed rate: 1 USD = 3.6725 AED
    
    const rates: Record<string, number> = { 
      AED: 1,
      USD: 1 / USD_TO_AED // 1 AED = ~0.2723 USD
    };
    
    for (const [currency, usdRate] of Object.entries(data.data)) {
      if (usdRate !== null && usdRate !== undefined && currency !== 'USD') {
        // 1 USD = USD_TO_AED AED, and 1 USD = usdRate CURRENCY
        // So 1 AED = usdRate / USD_TO_AED CURRENCY
        rates[currency] = (usdRate as number) / USD_TO_AED;
      }
    }

    // Add GCC currencies with fixed rates (pegged currencies)
    rates['SAR'] = 3.75 / USD_TO_AED; // Saudi Riyal (pegged to USD at 3.75)
    rates['KWD'] = 0.307 / USD_TO_AED; // Kuwaiti Dinar
    rates['QAR'] = 3.64 / USD_TO_AED; // Qatari Riyal (pegged to USD at 3.64)
    rates['BHD'] = 0.376 / USD_TO_AED; // Bahraini Dinar (pegged to USD at 0.376)
    rates['OMR'] = 0.385 / USD_TO_AED; // Omani Rial (pegged to USD at 0.385)
    rates['JOD'] = 0.709 / USD_TO_AED; // Jordanian Dinar (pegged to USD at 0.709)
    rates['EGP'] = 51.0 / USD_TO_AED; // Egyptian Pound (approximate)
    rates['PKR'] = 280.0 / USD_TO_AED; // Pakistani Rupee (approximate)
    
    // Update cache
    ratesCache = { data: rates, timestamp: Date.now() };
    
    console.log("Fresh rates fetched successfully:", Object.keys(rates).length, "currencies");

    return new Response(
      JSON.stringify({ rates, cached: false }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Currency rates error:", error);
    
    // Return cached data if available
    if (ratesCache) {
      return new Response(
        JSON.stringify({ rates: ratesCache.data, cached: true, stale: true }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
