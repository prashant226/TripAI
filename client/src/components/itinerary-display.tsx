import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Utensils, 
  Bed, 
  Star, 
  Navigation,
  Camera,
  Coffee,
  Sunset,
  Moon,
  Clock
} from "lucide-react";
import { GeneratedItinerary } from "@/types/itinerary";

interface ItineraryDisplayProps {
  itinerary: GeneratedItinerary;
  rawJSON: string;
}

export function ItineraryDisplay({ itinerary }: ItineraryDisplayProps) {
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
      case 'relaxation': return <Star className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'nature': return 'bg-green-100 text-green-800 border-green-200';
      case 'food': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'culture': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'adventure': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'relaxation': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Beautiful Header */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white rounded-3xl overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Beautiful travel landscape"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative p-8 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full mb-6 border border-white/30">
            <MapPin className="w-5 h-5 mr-3" />
            <span className="font-semibold">AI-Generated Itinerary</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            Your Perfect {Object.keys(itinerary).length}-Day Adventure
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Personalized recommendations crafted just for your interests and budget
          </p>
        </div>
      </div>

      {/* Day Cards */}
      {sortedDays.map(([dayKey, day], index) => {
        const dayNumber = parseInt(dayKey.replace("day", ""));
        
        return (
          <Card key={dayKey} className="overflow-hidden shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
            <CardHeader className="bg-gradient-to-r from-primary to-blue-600 text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <img 
                  src="https://images.unsplash.com/photo-1448387473223-5c37445527e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Road trip background"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative flex items-center justify-between">
                <CardTitle className="text-2xl flex items-center space-x-4">
                  <div className="bg-white text-primary rounded-2xl w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg">
                    {dayNumber}
                  </div>
                  <span>Day {dayNumber} Adventure</span>
                </CardTitle>
                <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/30">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">Starts {day.departure_time}</span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-8 space-y-8">
              {/* Meals Section with Enhanced Images */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3 text-gray-800">
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                    <Utensils className="w-4 h-4 text-white" />
                  </div>
                  <span>Culinary Journey</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Breakfast */}
                  <div className="group cursor-pointer">
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                      {day.breakfast_spot.image_url && (
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={day.breakfast_spot.image_url} 
                            alt={day.breakfast_spot.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1495214783159-3503fd1b572d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          <div className="absolute bottom-4 left-4">
                            <div className="bg-yellow-500 text-white rounded-full p-2">
                              <Coffee className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center space-x-2 mb-3">
                          <Coffee className="w-5 h-5 text-yellow-600" />
                          <span className="font-bold text-yellow-800 text-lg">Breakfast</span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg mb-2">{day.breakfast_spot.name}</h4>
                        <p className="text-gray-600 flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-yellow-500" />
                          <span>{day.breakfast_spot.location}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Lunch */}
                  <div className="group cursor-pointer">
                    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                      {day.lunch_spot.image_url && (
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={day.lunch_spot.image_url} 
                            alt={day.lunch_spot.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          <div className="absolute bottom-4 left-4">
                            <div className="bg-orange-500 text-white rounded-full p-2">
                              <Sunset className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center space-x-2 mb-3">
                          <Sunset className="w-5 h-5 text-orange-600" />
                          <span className="font-bold text-orange-800 text-lg">Lunch</span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg mb-2">{day.lunch_spot.name}</h4>
                        <p className="text-gray-600 flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-orange-500" />
                          <span>{day.lunch_spot.location}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Dinner */}
                  <div className="group cursor-pointer">
                    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border border-purple-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
                      {day.dinner_spot.image_url && (
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={day.dinner_spot.image_url} 
                            alt={day.dinner_spot.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              e.currentTarget.src = "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          <div className="absolute bottom-4 left-4">
                            <div className="bg-purple-500 text-white rounded-full p-2">
                              <Moon className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center space-x-2 mb-3">
                          <Moon className="w-5 h-5 text-purple-600" />
                          <span className="font-bold text-purple-800 text-lg">Dinner</span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg mb-2">{day.dinner_spot.name}</h4>
                        <p className="text-gray-600 flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-purple-500" />
                          <span>{day.dinner_spot.location}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Activities Section with Enhanced Design */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3 text-gray-800">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <Camera className="w-4 h-4 text-white" />
                  </div>
                  <span>Experiences & Adventures</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {day.activities.map((activity, idx) => (
                    <Card key={idx} className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-0 bg-gradient-to-br from-white to-gray-50">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="font-bold text-gray-900 text-lg flex-1 group-hover:text-primary transition-colors">{activity.name}</h4>
                          <Badge className={`ml-3 border ${getCategoryColor(activity.category)} hover:scale-110 transition-transform`}>
                            <span className="flex items-center space-x-2">
                              {getCategoryIcon(activity.category)}
                              <span className="text-xs font-semibold capitalize">{activity.category}</span>
                            </span>
                          </Badge>
                        </div>
                        <p className="text-gray-700 mb-4 leading-relaxed">{activity.description}</p>
                        <div className="flex items-center space-x-2 text-gray-500 bg-gray-100 rounded-full px-3 py-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">{activity.location}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator className="my-8" />

              {/* Accommodation Only */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3 text-gray-800">
                  <div className="w-8 h-8 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center">
                    <Bed className="w-4 h-4 text-white" />
                  </div>
                  <span>Where You'll Stay</span>
                </h3>
                {day.stay_option && day.stay_option.name !== "N/A - Return Home" ? (
                  <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-start space-x-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-lg">
                          <Bed className="w-10 h-10 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 text-2xl mb-3">{day.stay_option.name}</h4>
                          <div className="space-y-3">
                            <p className="text-gray-700 flex items-center space-x-3 text-lg">
                              <MapPin className="w-5 h-5 text-blue-500" />
                              <span className="font-medium">{day.stay_option.location}</span>
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <span className="text-gray-600 font-medium">Price Range:</span>
                                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold">{day.stay_option.price_range}</span>
                              </div>
                              <div className="flex items-center space-x-2 bg-yellow-100 px-4 py-2 rounded-full">
                                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                                <span className="text-yellow-800 font-bold">{day.stay_option.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-0 shadow-xl">
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-3xl flex items-center justify-center shadow-lg">
                          <Navigation className="w-10 h-10 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-2xl mb-2">Journey Home</h4>
                          <p className="text-gray-700 text-lg">
                            Time to head back with amazing memories from your adventure!
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}