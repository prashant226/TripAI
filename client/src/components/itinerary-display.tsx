import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Utensils, 
  Bed, 
  Car, 
  Clock, 
  Star, 
  Navigation,
  Camera,
  Coffee,
  Sunset,
  Moon
} from "lucide-react";
import { GeneratedItinerary } from "@/types/itinerary";

interface ItineraryDisplayProps {
  itinerary: GeneratedItinerary;
  rawJSON: string;
}

export function ItineraryDisplay({ itinerary, rawJSON }: ItineraryDisplayProps) {
  const sortedDays = Object.entries(itinerary).sort(([a], [b]) => {
    const dayNumA = parseInt(a.replace("day", ""));
    const dayNumB = parseInt(b.replace("day", ""));
    return dayNumA - dayNumB;
  });

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'nature': return <MapPin className="w-4 h-4" />;
      case 'food': return <Utensils className="w-4 h-4" />;
      case 'culture': return <Camera className="w-4 h-4" />;
      case 'adventure': return <Navigation className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'nature': return 'bg-green-100 text-green-800';
      case 'food': return 'bg-orange-100 text-orange-800';
      case 'culture': return 'bg-purple-100 text-purple-800';
      case 'adventure': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="itinerary" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="itinerary">Detailed Itinerary</TabsTrigger>
          <TabsTrigger value="raw">Raw Data</TabsTrigger>
        </TabsList>
        
        <TabsContent value="itinerary" className="space-y-6">
          {sortedDays.map(([dayKey, day], index) => {
            const dayNumber = parseInt(dayKey.replace("day", ""));
            
            return (
              <Card key={dayKey} className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
                <CardHeader className="bg-gradient-to-r from-primary to-blue-600 text-white">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl flex items-center space-x-2">
                      <span className="bg-white text-primary rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                        {dayNumber}
                      </span>
                      <span>Day {dayNumber}</span>
                    </CardTitle>
                    <div className="flex items-center space-x-2 text-blue-100">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Departure: {day.departure_time}</span>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6 space-y-6">
                  {/* Meals Section */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Utensils className="w-5 h-5 text-primary" />
                      <span>Meals</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-yellow-50 rounded-lg border border-yellow-200 overflow-hidden">
                        {day.breakfast_spot.image_url && (
                          <img 
                            src={day.breakfast_spot.image_url} 
                            alt={day.breakfast_spot.name}
                            className="w-full h-32 object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <div className="p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Coffee className="w-4 h-4 text-yellow-600" />
                            <span className="font-medium text-yellow-800">Breakfast</span>
                          </div>
                          <h4 className="font-semibold text-gray-900">{day.breakfast_spot.name}</h4>
                          <p className="text-sm text-gray-600 flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{day.breakfast_spot.location}</span>
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-orange-50 rounded-lg border border-orange-200 overflow-hidden">
                        {day.lunch_spot.image_url && (
                          <img 
                            src={day.lunch_spot.image_url} 
                            alt={day.lunch_spot.name}
                            className="w-full h-32 object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <div className="p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Sunset className="w-4 h-4 text-orange-600" />
                            <span className="font-medium text-orange-800">Lunch</span>
                          </div>
                          <h4 className="font-semibold text-gray-900">{day.lunch_spot.name}</h4>
                          <p className="text-sm text-gray-600 flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{day.lunch_spot.location}</span>
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-purple-50 rounded-lg border border-purple-200 overflow-hidden">
                        {day.dinner_spot.image_url && (
                          <img 
                            src={day.dinner_spot.image_url} 
                            alt={day.dinner_spot.name}
                            className="w-full h-32 object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )}
                        <div className="p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Moon className="w-4 h-4 text-purple-600" />
                            <span className="font-medium text-purple-800">Dinner</span>
                          </div>
                          <h4 className="font-semibold text-gray-900">{day.dinner_spot.name}</h4>
                          <p className="text-sm text-gray-600 flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{day.dinner_spot.location}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Activities Section */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Camera className="w-5 h-5 text-primary" />
                      <span>Activities & Attractions</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {day.activities.map((activity, idx) => (
                        <Card key={idx} className="bg-gray-50 border-gray-200">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-gray-900 flex-1">{activity.name}</h4>
                              <Badge className={`ml-2 ${getCategoryColor(activity.category)}`}>
                                <span className="flex items-center space-x-1">
                                  {getCategoryIcon(activity.category)}
                                  <span className="text-xs">{activity.category}</span>
                                </span>
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                            <p className="text-xs text-gray-500 flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{activity.location}</span>
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Accommodation & Travel Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                        <Bed className="w-5 h-5 text-primary" />
                        <span>Accommodation</span>
                      </h3>
                      {day.stay_option ? (
                        <Card className="bg-blue-50 border-blue-200">
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">{day.stay_option.name}</h4>
                            <div className="space-y-2 text-sm text-gray-600">
                              <p className="flex items-center space-x-2">
                                <MapPin className="w-3 h-3" />
                                <span>{day.stay_option.location}</span>
                              </p>
                              <p className="flex items-center space-x-2">
                                <span className="font-medium">Price Range:</span>
                                <span>{day.stay_option.price_range}</span>
                              </p>
                              <div className="flex items-center space-x-2">
                                <Star className="w-3 h-3 text-yellow-500" />
                                <span>{day.stay_option.rating}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ) : (
                        <Card className="bg-orange-50 border-orange-200">
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-gray-900 mb-2">Return Journey</h4>
                            <p className="text-sm text-gray-600">
                              No overnight stay required - returning home on this day.
                            </p>
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                        <Car className="w-5 h-5 text-primary" />
                        <span>Travel Information</span>
                      </h3>
                      <Card className="bg-green-50 border-green-200">
                        <CardContent className="p-4">
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-700">Total Distance:</span>
                              <span className="text-gray-900 font-semibold">{day.total_distance_km} km</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-700">Estimated Driving:</span>
                              <span className="text-gray-900 font-semibold">
                                {Math.round(day.total_distance_km / 60 * 10) / 10} hours
                              </span>
                            </div>
                            {day.gps_coordinates && day.gps_coordinates.length > 0 && (
                              <div className="pt-2 border-t border-green-300">
                                <span className="font-medium text-gray-700 text-xs">Route Waypoints:</span>
                                <p className="text-xs text-gray-600 mt-1">
                                  {day.gps_coordinates.slice(0, 3).join(' → ')}
                                  {day.gps_coordinates.length > 3 && '...'}
                                </p>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>
        
        <TabsContent value="raw" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Raw Itinerary Data (JSON)</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-gray-50 p-4 rounded-lg text-xs overflow-auto max-h-96 border">
                {rawJSON}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}