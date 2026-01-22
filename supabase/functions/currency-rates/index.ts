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
    // Base currency is AED (since products are priced in AED)
    const currencies = "USD,SAR,KWD,QAR,BHD,OMR,GBP,EUR,JPY,CNY,INR,EGP,JOD,TRY,PKR,AUD,CAD,SGD,MYR";
    const apiUrl = `https://api.freecurrencyapi.com/v1/latest?apikey=${FREECURRENCY_API_KEY}&base_currency=AED&currencies=${currencies}`;
    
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
    
    if (!data.data) {
      console.error("Invalid response from FreeCurrencyAPI:", data);
      return new Response(
        JSON.stringify({ error: "Invalid API response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Add AED itself (1:1)
    const rates = { AED: 1, ...data.data };
    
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
