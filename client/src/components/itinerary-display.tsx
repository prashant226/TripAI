import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Utensils, MapPin, Bed, Navigation, Code } from "lucide-react";
import { GeneratedItinerary } from "@/types/itinerary";
import { MapDisplay } from "./map-display";

interface ItineraryDisplayProps {
  itinerary: GeneratedItinerary;
  rawJSON: string;
}

export function ItineraryDisplay({ itinerary, rawJSON }: ItineraryDisplayProps) {
  const [openDays, setOpenDays] = useState<Set<string>>(new Set(["day1"]));
  const [showJSON, setShowJSON] = useState(false);

  const toggleDay = (dayKey: string) => {
    const newOpenDays = new Set(openDays);
    if (newOpenDays.has(dayKey)) {
      newOpenDays.delete(dayKey);
    } else {
      newOpenDays.add(dayKey);
    }
    setOpenDays(newOpenDays);
  };

  const sortedDays = Object.entries(itinerary).sort(([a], [b]) => {
    const dayNumA = parseInt(a.replace("day", ""));
    const dayNumB = parseInt(b.replace("day", ""));
    return dayNumA - dayNumB;
  });

  const getMealImage = (imageUrl: string, mealType: string) => {
    // Placeholder image URLs for different meal types
    const placeholderImages = {
      breakfast: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=300&h=200&fit=crop",
      lunch: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop", 
      dinner: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop"
    };
    
    return placeholderImages[mealType as keyof typeof placeholderImages] || imageUrl;
  };

  const getBgColor = (dayIndex: number) => {
    const colors = [
      "from-primary-50 to-blue-50",
      "from-green-50 to-emerald-50", 
      "from-purple-50 to-pink-50",
      "from-amber-50 to-orange-50",
      "from-cyan-50 to-blue-50"
    ];
    return colors[dayIndex % colors.length];
  };

  const getDayColor = (dayIndex: number) => {
    const colors = ["bg-primary", "bg-green-500", "bg-purple-500", "bg-amber-500", "bg-cyan-500"];
    return colors[dayIndex % colors.length];
  };

  return (
    <div className="space-y-6">
      {sortedDays.map(([dayKey, day], index) => {
        const dayNumber = parseInt(dayKey.replace("day", ""));
        const isOpen = openDays.has(dayKey);
        
        return (
          <Card key={dayKey} className="overflow-hidden shadow-lg border border-gray-200">
            <Collapsible open={isOpen} onOpenChange={() => toggleDay(dayKey)}>
              <CollapsibleTrigger asChild>
                <div className={`p-6 border-b border-gray-200 bg-gradient-to-r ${getBgColor(index)} cursor-pointer hover:opacity-90 transition-opacity`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 ${getDayColor(index)} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                        {dayNumber}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Day {dayNumber} - Road Trip Adventure
                        </h3>
                        <p className="text-sm text-gray-600">
                          {new Date(Date.now() + (dayNumber - 1) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric', 
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Departure</p>
                        <p className="font-semibold text-gray-900">{day.departure_time}</p>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                  </div>
                </div>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <CardContent className="p-6">
                  {/* Meals Section */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Utensils className="w-5 h-5 mr-2 text-amber-500" />
                      Meals
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Breakfast */}
                      <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                        <img
                          src={getMealImage(day.breakfast_spot.image_url, "breakfast")}
                          alt={day.breakfast_spot.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <div className="text-sm">
                          <p className="font-semibold text-gray-900">{day.breakfast_spot.name}</p>
                          <p className="text-gray-600">{day.breakfast_spot.location}</p>
                          <p className="text-xs text-amber-600 mt-1">🌅 Breakfast</p>
                        </div>
                      </div>

                      {/* Lunch */}
                      <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                        <img
                          src={getMealImage(day.lunch_spot.image_url, "lunch")}
                          alt={day.lunch_spot.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <div className="text-sm">
                          <p className="font-semibold text-gray-900">{day.lunch_spot.name}</p>
                          <p className="text-gray-600">{day.lunch_spot.location}</p>
                          <p className="text-xs text-green-600 mt-1">🌞 Lunch</p>
                        </div>
                      </div>

                      {/* Dinner */}
                      <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                        <img
                          src={getMealImage(day.dinner_spot.image_url, "dinner")}
                          alt={day.dinner_spot.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <div className="text-sm">
                          <p className="font-semibold text-gray-900">{day.dinner_spot.name}</p>
                          <p className="text-gray-600">{day.dinner_spot.location}</p>
                          <p className="text-xs text-purple-600 mt-1">🌙 Dinner</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Activities Section */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-green-500" />
                      Activities & Attractions
                    </h4>
                    <div className="space-y-3">
                      {day.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                          <div>
                            <p className="font-semibold text-gray-900">{activity.name}</p>
                            <p className="text-sm text-gray-600">{activity.location} - {activity.description}</p>
                            <p className="text-xs text-green-600 mt-1">🎯 {activity.category}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Distance & Stay */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <h5 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Navigation className="w-4 h-4 mr-2 text-blue-500" />
                        Distance
                      </h5>
                      <p className="text-sm text-gray-600">Total: {day.total_distance_km} km</p>
                      <p className="text-xs text-blue-600 mt-1">
                        ≈ {Math.round(day.total_distance_km / 60 * 10) / 10} hours driving
                      </p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <h5 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Bed className="w-4 h-4 mr-2 text-green-500" />
                        Stay Option
                      </h5>
                      <p className="text-sm text-gray-600">{day.stay_option.name}</p>
                      <p className="text-xs text-green-600 mt-1">
                        {day.stay_option.price_range} • {day.stay_option.rating}
                      </p>
                    </div>
                  </div>

                  {/* Map Display */}
                  <MapDisplay
                    coordinates={day.gps_coordinates}
                    dayNumber={dayNumber}
                    locations={[
                      day.breakfast_spot.location,
                      day.lunch_spot.location,
                      day.dinner_spot.location,
                      day.stay_option.location
                    ]}
                  />
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        );
      })}

      {/* Debug JSON Section */}
      <Card className="bg-gray-100">
        <CardContent className="p-6">
          <Collapsible open={showJSON} onOpenChange={setShowJSON}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="p-0 h-auto text-left">
                <div className="flex items-center space-x-2">
                  <Code className="w-4 h-4" />
                  <span className="font-semibold text-gray-700">Show Raw JSON (Debug)</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showJSON ? "rotate-180" : ""}`} />
                </div>
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-4 bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-green-400 text-sm whitespace-pre-wrap">
                  {JSON.stringify(JSON.parse(rawJSON), null, 2)}
                </pre>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>
    </div>
  );
}
