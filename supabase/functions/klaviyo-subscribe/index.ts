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

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const KLAVIYO_API_KEY = Deno.env.get("KLAVIYO_API_KEY");
    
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

    // First, create or update the profile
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
      console.log("New profile created:", profileId);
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
      console.log("Existing profile found:", profileId);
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
        console.log("Profile subscribed to list:", listId);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Successfully subscribed!",
        profileId 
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
