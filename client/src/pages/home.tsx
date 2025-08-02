import { useState } from "react";
import { useLocation } from "wouter";
import { TravelForm } from "@/components/travel-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Utensils, Download, Loader2, Sparkles, Clock, Heart, Map } from "lucide-react";
import { TripInputs } from "@/types/itinerary";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [, setLocation] = useLocation();

  const handleGenerateItinerary = async (inputs: TripInputs) => {
    try {
      setIsLoading(true);
      setError("");
      
      const response = await apiRequest("POST", "/api/generate-itinerary", inputs);
      const data = await response.json();
      
      // Store in session storage and navigate to results page
      sessionStorage.setItem('currentItinerary', JSON.stringify(data.itinerary));
      sessionStorage.setItem('currentItineraryId', data.id);
      sessionStorage.setItem('currentRawJSON', JSON.stringify(data.itinerary, null, 2));
      
      setLocation('/results');
    } catch (error) {
      console.error("Error generating itineracy:", error);
      setError(error instanceof Error ? error.message : "Failed to generate itinerary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const WelcomeState = () => (
    <div className="text-center py-12">
      {/* Hero Section with Background Image */}
      <div className="relative mb-12 overflow-hidden rounded-3xl">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Scenic mountain road perfect for road trips"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/70"></div>
        </div>
        <div className="relative text-white p-12 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Your Perfect Road Trip Awaits
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Let our AI create a personalized road trip itinerary tailored to your interests, budget, and travel style. 
            From hidden gems to must-see attractions, we've got you covered.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Clock className="w-5 h-5" />
              <span className="text-sm">Generated in minutes</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <Heart className="w-5 h-5" />
              <span className="text-sm">Tailored to your interests</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">Real locations & routes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid with Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="group">
          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Mountain road trip route planning"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-blue-600/20"></div>
              <div className="absolute bottom-4 left-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Route Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                AI-powered optimization creates the most efficient routes with perfect stops for meals, activities, and rest.
              </p>
            </div>
          </div>
        </div>
        
        <div className="group">
          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Local restaurant dining experience"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-green-600/20"></div>
              <div className="absolute bottom-4 left-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Utensils className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Local Discoveries</h3>
              <p className="text-gray-600 leading-relaxed">
                Discover authentic local restaurants, hidden gems, and unique attractions that match your interests perfectly.
              </p>
            </div>
          </div>
        </div>
        
        <div className="group">
          <div className="bg-white rounded-2xl shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="h-48 bg-gradient-to-br from-amber-400 to-orange-600 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Travel planning and itinerary documents"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-orange-600/20"></div>
              <div className="absolute bottom-4 left-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Download className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Complete Itinerary</h3>
              <p className="text-gray-600 leading-relaxed">
                Get detailed day-by-day plans with maps, timings, and downloadable PDF guides for offline access.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 bg-gradient-to-r from-primary to-blue-600 rounded-3xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Ready to Start Planning?</h2>
        <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
          Fill in your travel preferences in the sidebar and let our AI create your perfect road trip in minutes!
        </p>
        <div className="animate-bounce">
          <MapPin className="w-8 h-8 mx-auto" />
        </div>
      </div>
    </div>
  );

  const LoadingState = () => (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center">
        <Loader2 className="h-16 w-16 animate-spin mx-auto mb-4 text-primary" />
        <p className="text-xl text-gray-600">Generating your perfect road trip...</p>
        <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
      </div>
    </div>
  );

  const ErrorState = () => (
    <div className="text-center py-16">
      <Card className="max-w-md mx-auto border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="text-red-600 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Generation Failed</h3>
            <p className="text-sm">{error}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto p-8">
        {/* Header with Logo */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Map className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">SmartRoadTrip</h1>
              <p className="text-sm text-gray-500">AI-Powered Trip Planner</p>
            </div>
          </div>
        </div>

        {/* Travel Planning Form */}
        <div className="mb-12">
          <Card className="shadow-xl border-2">
            <CardHeader className="bg-gradient-to-r from-primary to-blue-600 text-white text-center">
              <CardTitle className="text-2xl mb-2">Plan Your Perfect Road Trip</CardTitle>
              <p className="text-blue-100">Fill in your preferences and let AI create your adventure</p>
            </CardHeader>
            <CardContent className="p-8">
              <TravelForm onGenerateItinerary={handleGenerateItinerary} isLoading={isLoading} />
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        {isLoading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState />
        ) : (
          <WelcomeState />
        )}
      </div>
    </div>
  );
}
