import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { ItineraryDisplay } from "@/components/itinerary-display";
import { PaymentSection } from "@/components/payment-section";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Utensils, Download, Loader2 } from "lucide-react";
import { TripInputs, GeneratedItinerary } from "@/types/itinerary";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [itineraryId, setItineraryId] = useState<string>("");
  const [rawJSON, setRawJSON] = useState<string>("");
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [error, setError] = useState<string>("");

  const handleGenerateItinerary = async (inputs: TripInputs) => {
    try {
      setIsLoading(true);
      setError("");
      setItinerary(null);
      setPaymentCompleted(false);
      
      const response = await apiRequest("POST", "/api/generate-itinerary", inputs);
      const data = await response.json();
      
      setItinerary(data.itinerary);
      setItineraryId(data.id);
      setRawJSON(JSON.stringify(data.itinerary, null, 2));
    } catch (error) {
      console.error("Error generating itinerary:", error);
      setError(error instanceof Error ? error.message : "Failed to generate itinerary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    setPaymentCompleted(true);
  };

  const WelcomeState = () => (
    <div className="text-center py-16">
      <img
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
        alt="Scenic mountain road perfect for road trips"
        className="w-full max-w-2xl h-64 object-cover rounded-xl shadow-lg mx-auto mb-8"
      />
      
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready for Your Next Adventure?</h2>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Fill in your preferences in the sidebar and let our AI create the perfect road trip itinerary tailored just for you.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Route Planning</h3>
          <p className="text-gray-600">AI-powered optimization for the best routes and stops</p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Utensils className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Local Recommendations</h3>
          <p className="text-gray-600">Discover hidden gems and local favorites along your route</p>
        </div>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download className="w-8 h-8 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Downloadable Guides</h3>
          <p className="text-gray-600">Get detailed PDF itineraries for offline access</p>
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
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar onGenerateItinerary={handleGenerateItinerary} isLoading={isLoading} />
      
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Perfect Road Trip Awaits</h2>
            <p className="text-gray-600">AI-generated personalized itinerary based on your preferences</p>
          </div>

          {/* Main Content */}
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState />
          ) : itinerary ? (
            <div className="space-y-8">
              <ItineraryDisplay itinerary={itinerary} rawJSON={rawJSON} />
              {itineraryId && (
                <PaymentSection 
                  itineraryId={itineraryId} 
                  onPaymentSuccess={handlePaymentSuccess}
                />
              )}
            </div>
          ) : (
            <WelcomeState />
          )}
        </div>
      </div>
    </div>
  );
}
