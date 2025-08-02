import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || "" 
});

export interface TripInputs {
  startingLocation: string;
  budget: string;
  interests: string[];
  explorationRange: string;
  numberOfPeople: string;
  numberOfDays: string;
  dailyTravelHours: string;
}

export interface DayItinerary {
  departure_time: string;
  breakfast_spot: {
    name: string;
    image_url: string;
    location: string;
  };
  lunch_spot: {
    name: string;
    image_url: string;
    location: string;
  };
  dinner_spot: {
    name: string;
    image_url: string;
    location: string;
  };
  activities: Array<{
    name: string;
    location: string;
    description: string;
    category: string;
  }>;
  stay_option: {
    name: string;
    location: string;
    price_range: string;
    rating: string;
  };
  distances_km: number[];
  total_distance_km: number;
  gps_coordinates: string[];
}

export interface GeneratedItinerary {
  [key: string]: DayItinerary;
}

function buildGeminiPrompt(inputs: TripInputs): string {
  return `You are a professional travel planner. Generate a detailed road trip itinerary in JSON format based on these requirements:

Starting Location: ${inputs.startingLocation}
Budget: ${inputs.budget} (Low: ₹2,000-5,000/day, Medium: ₹5,000-10,000/day, High: ₹10,000+/day)
Interests: ${inputs.interests.join(", ")}
Exploration Range: ${inputs.explorationRange} km from starting location
Number of People: ${inputs.numberOfPeople}
Number of Days: ${inputs.numberOfDays}
Daily Travel Hours: ${inputs.dailyTravelHours} hours

Generate a JSON object with keys day1, day2, day3, etc. for each day. Each day must include:

1. departure_time: (e.g., "8:00 AM")
2. breakfast_spot: {name, image_url, location}
3. lunch_spot: {name, image_url, location}  
4. dinner_spot: {name, image_url, location}
5. activities: [{name, location, description, category}] - array of activities
6. stay_option: {name, location, price_range, rating}
7. distances_km: [array of segment distances]
8. total_distance_km: total distance for the day
9. gps_coordinates: [array of "lat,lng" strings for key locations]

Requirements:
- Ensure realistic travel times and distances
- Include popular and authentic local restaurants and attractions
- Use actual place names and locations
- Provide varied activities matching the selected interests
- Stay within the specified budget range
- For image_urls, use descriptive placeholders like "restaurant-exterior.jpg", "scenic-view.jpg"
- GPS coordinates should be realistic for the locations mentioned
- Activities should match the interests: Nature, Food, Adventure, Culture, Relaxation

Return only valid JSON, no additional text.`;
}

export async function generateItinerary(inputs: TripInputs): Promise<GeneratedItinerary> {
  try {
    const prompt = buildGeminiPrompt(inputs);
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          patternProperties: {
            "^day\\d+$": {
              type: "object",
              properties: {
                departure_time: { type: "string" },
                breakfast_spot: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    image_url: { type: "string" },
                    location: { type: "string" }
                  },
                  required: ["name", "image_url", "location"]
                },
                lunch_spot: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    image_url: { type: "string" },
                    location: { type: "string" }
                  },
                  required: ["name", "image_url", "location"]
                },
                dinner_spot: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    image_url: { type: "string" },
                    location: { type: "string" }
                  },
                  required: ["name", "image_url", "location"]
                },
                activities: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      location: { type: "string" },
                      description: { type: "string" },
                      category: { type: "string" }
                    },
                    required: ["name", "location", "description", "category"]
                  }
                },
                stay_option: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    location: { type: "string" },
                    price_range: { type: "string" },
                    rating: { type: "string" }
                  },
                  required: ["name", "location", "price_range", "rating"]
                },
                distances_km: {
                  type: "array",
                  items: { type: "number" }
                },
                total_distance_km: { type: "number" },
                gps_coordinates: {
                  type: "array",
                  items: { type: "string" }
                }
              },
              required: ["departure_time", "breakfast_spot", "lunch_spot", "dinner_spot", "activities", "stay_option", "distances_km", "total_distance_km", "gps_coordinates"]
            }
          }
        }
      },
      contents: prompt,
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini API");
    }

    const itinerary: GeneratedItinerary = JSON.parse(rawJson);
    return itinerary;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error(`Failed to generate itinerary: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
