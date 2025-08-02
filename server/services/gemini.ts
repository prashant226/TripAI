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
  return `Create a ${inputs.numberOfDays}-day road trip itinerary starting from ${inputs.startingLocation} with a ${inputs.budget} budget for ${inputs.numberOfPeople} people, interested in: ${inputs.interests.join(", ")}.

Return ONLY a valid JSON object with this exact structure:

{
  "day1": {
    "departure_time": "8:00 AM",
    "breakfast_spot": {
      "name": "Restaurant Name",
      "image_url": "breakfast-image.jpg",
      "location": "City, State"
    },
    "lunch_spot": {
      "name": "Restaurant Name", 
      "image_url": "lunch-image.jpg",
      "location": "City, State"
    },
    "dinner_spot": {
      "name": "Restaurant Name",
      "image_url": "dinner-image.jpg", 
      "location": "City, State"
    },
    "activities": [
      {
        "name": "Activity Name",
        "location": "Location",
        "description": "Brief description",
        "category": "${inputs.interests[0] || 'sightseeing'}"
      }
    ],
    "stay_option": {
      "name": "Hotel Name",
      "location": "City, State",
      "price_range": "₹2000-4000",
      "rating": "4.2/5"
    },
    "distances_km": [50, 30, 25],
    "total_distance_km": 105,
    "gps_coordinates": ["12.9716,77.5946", "13.0827,80.2707"]
  }
}

Include day1 through day${inputs.numberOfDays}. Use real places within ${inputs.explorationRange}km of ${inputs.startingLocation}. Match budget: Low=₹2000-5000/day, Medium=₹5000-10000/day, High=₹10000+/day.`;
}

export async function generateItinerary(inputs: TripInputs): Promise<GeneratedItinerary> {
  try {
    const prompt = buildGeminiPrompt(inputs);
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini API");
    }

    console.log("Raw Gemini response:", rawJson);
    
    // Clean the response to ensure it's valid JSON
    let cleanJson = rawJson.trim();
    if (cleanJson.startsWith('```json')) {
      cleanJson = cleanJson.replace(/```json\n?/, '').replace(/\n?```$/, '');
    }
    
    try {
      const itinerary: GeneratedItinerary = JSON.parse(cleanJson);
      return itinerary;
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      throw new Error(`Invalid JSON response from Gemini: ${parseError instanceof Error ? parseError.message : 'Parse failed'}`);
    }
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error(`Failed to generate itinerary: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
