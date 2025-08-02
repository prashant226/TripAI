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

export interface TripInputs {
  startingLocation: string;
  budget: "low" | "medium" | "high";
  interests: string[];
  explorationRange: string;
  numberOfPeople: string;
  numberOfDays: string;
  dailyTravelHours: string;
}
