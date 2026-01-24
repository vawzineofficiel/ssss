import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface SubscribeRequest {
  email: string;
  listId?: string;
}

// Shopify configuration
const SHOPIFY_STORE_DOMAIN = "my-first-repo-avh7m.myshopify.com";
const SHOPIFY_API_VERSION = "2024-01";

async function syncToShopify(email: string, accessToken: string): Promise<{ success: boolean; customerId?: string; error?: string }> {
  try {
    // Step 1: Search for existing customer by email
    const searchUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/customers/search.json?query=email:${encodeURIComponent(email)}`;
    
    const searchResponse = await fetch(searchUrl, {
      method: "GET",
      headers: {
        "X-Shopify-Access-Token": accessToken,
        "Content-Type": "application/json",
      },
    });

    if (!searchResponse.ok) {
      const errorText = await searchResponse.text();
      console.error("Shopify search error:", errorText);
      return { success: false, error: `Search failed: ${searchResponse.status}` };
    }

    const searchData = await searchResponse.json();
    const existingCustomer = searchData.customers?.[0];

    if (existingCustomer) {
      // Step 2a: Update existing customer's email marketing consent
      console.log("Found existing Shopify customer:", existingCustomer.id);
      
      const updateUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/customers/${existingCustomer.id}.json`;
      
      const updateResponse = await fetch(updateUrl, {
        method: "PUT",
        headers: {
          "X-Shopify-Access-Token": accessToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: {
            id: existingCustomer.id,
            email_marketing_consent: {
              state: "subscribed",
              opt_in_level: "single_opt_in",
              consent_updated_at: new Date().toISOString(),
            },
          },
        }),
      });

      if (!updateResponse.ok) {
        const errorText = await updateResponse.text();
        console.error("Shopify update error:", errorText);
        return { success: false, error: `Update failed: ${updateResponse.status}` };
      }

      console.log("Updated Shopify customer subscription status");
      return { success: true, customerId: existingCustomer.id.toString() };
    } else {
      // Step 2b: Create new customer with subscribed status
      console.log("Creating new Shopify customer for:", email);
      
      const createUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/customers.json`;
      
      const createResponse = await fetch(createUrl, {
        method: "POST",
        headers: {
          "X-Shopify-Access-Token": accessToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: {
            email: email,
            email_marketing_consent: {
              state: "subscribed",
              opt_in_level: "single_opt_in",
              consent_updated_at: new Date().toISOString(),
            },
            tags: "newsletter,website-signup",
          },
        }),
      });

      if (!createResponse.ok) {
        const errorText = await createResponse.text();
        console.error("Shopify create error:", errorText);
        return { success: false, error: `Create failed: ${createResponse.status}` };
      }

      const createData = await createResponse.json();
      console.log("Created new Shopify customer:", createData.customer?.id);
      return { success: true, customerId: createData.customer?.id?.toString() };
    }
  } catch (error: any) {
    console.error("Shopify sync error:", error);
    return { success: false, error: error.message };
  }
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const KLAVIYO_API_KEY = Deno.env.get("KLAVIYO_API_KEY");
    const SHOPIFY_ACCESS_TOKEN = Deno.env.get("SHOPIFY_ACCESS_TOKEN");
    
    if (!KLAVIYO_API_KEY) {
      console.error("KLAVIYO_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "Klaviyo API key not configured" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const { email, listId }: SubscribeRequest = await req.json();

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // ============================================
    // KLAVIYO INTEGRATION
    // ============================================
    
    // First, create or update the profile in Klaviyo
    const profileResponse = await fetch(
      "https://a.klaviyo.com/api/profiles/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Klaviyo-API-Key ${KLAVIYO_API_KEY}`,
          "revision": "2024-02-15",
        },
        body: JSON.stringify({
          data: {
            type: "profile",
            attributes: {
              email: email,
            },
          },
        }),
      }
    );

    let profileId: string;

    if (profileResponse.status === 201) {
      // New profile created
      const profileData = await profileResponse.json();
      profileId = profileData.data.id;
      console.log("New Klaviyo profile created:", profileId);
    } else if (profileResponse.status === 409) {
      // Profile already exists - get the existing profile ID
      const conflictData = await profileResponse.json();
      profileId = conflictData.errors?.[0]?.meta?.duplicate_profile_id;
      
      if (!profileId) {
        // Try to fetch the profile by email
        const getProfileResponse = await fetch(
          `https://a.klaviyo.com/api/profiles/?filter=equals(email,"${encodeURIComponent(email)}")`,
          {
            method: "GET",
            headers: {
              "Authorization": `Klaviyo-API-Key ${KLAVIYO_API_KEY}`,
              "revision": "2024-02-15",
            },
          }
        );
        
        if (getProfileResponse.ok) {
          const existingProfile = await getProfileResponse.json();
          profileId = existingProfile.data?.[0]?.id;
        }
      }
      console.log("Existing Klaviyo profile found:", profileId);
    } else {
      const errorText = await profileResponse.text();
      console.error("Klaviyo profile error:", errorText);
      return new Response(
        JSON.stringify({ error: "Failed to create profile", details: errorText }),
        {
          status: profileResponse.status,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // If a list ID is provided, subscribe to the list
    if (listId && profileId) {
      const subscribeResponse = await fetch(
        `https://a.klaviyo.com/api/lists/${listId}/relationships/profiles/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Klaviyo-API-Key ${KLAVIYO_API_KEY}`,
            "revision": "2024-02-15",
          },
          body: JSON.stringify({
            data: [
              {
                type: "profile",
                id: profileId,
              },
            ],
          }),
        }
      );

      if (!subscribeResponse.ok && subscribeResponse.status !== 204) {
        const errorText = await subscribeResponse.text();
        console.error("Klaviyo subscribe error:", errorText);
        // Don't fail - profile was still created
      } else {
        console.log("Profile subscribed to Klaviyo list:", listId);
      }
    }

    // ============================================
    // SHOPIFY INTEGRATION
    // ============================================
    
    let shopifyResult: { success: boolean; customerId?: string; error?: string } = { success: false };
    
    if (SHOPIFY_ACCESS_TOKEN) {
      console.log("Syncing subscription to Shopify...");
      shopifyResult = await syncToShopify(email, SHOPIFY_ACCESS_TOKEN);
      
      if (shopifyResult.success) {
        console.log("Shopify sync successful, customer ID:", shopifyResult.customerId);
      } else {
        console.error("Shopify sync failed:", shopifyResult.error);
        // Don't fail the whole request - Klaviyo was still successful
      }
    } else {
      console.warn("SHOPIFY_ACCESS_TOKEN not configured, skipping Shopify sync");
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Successfully subscribed!",
        klaviyo: {
          profileId 
        },
        shopify: {
          synced: shopifyResult.success,
          customerId: shopifyResult.customerId,
          error: shopifyResult.error
        }
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in klaviyo-subscribe function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
