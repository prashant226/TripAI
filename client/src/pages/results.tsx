import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ItineraryDisplay } from "@/components/itinerary-display";
import { PaymentModal } from "@/components/payment-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Download, CreditCard, MapPin } from "lucide-react";
import { GeneratedItinerary } from "@/types/itinerary";
import { apiRequest } from "@/lib/queryClient";

export default function Results() {
  const [, setLocation] = useLocation();
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [itineraryId, setItineraryId] = useState<string>("");
  const [rawJSON, setRawJSON] = useState<string>("");
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    // Get itinerary data from session storage or URL params
    const storedItinerary = sessionStorage.getItem('currentItinerary');
    const storedId = sessionStorage.getItem('currentItineraryId');
    const storedRawJSON = sessionStorage.getItem('currentRawJSON');
    
    if (storedItinerary && storedId) {
      setItinerary(JSON.parse(storedItinerary));
      setItineraryId(storedId);
      setRawJSON(storedRawJSON || '{}');
    } else {
      // Redirect back to home if no itinerary data
      setLocation('/');
    }
  }, [setLocation]);



  const handlePaymentSuccess = () => {
    setPaymentCompleted(true);
    setShowPaymentModal(false);
  };

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      const response = await fetch(`/api/download-pdf/${itineraryId}`);
      
      if (!response.ok) {
        throw new Error("Failed to download PDF");
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `smartroadtrip-itinerary-${itineraryId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: "₹49",
      features: [
        "Complete 5-day itinerary",
        "Restaurant recommendations", 
        "Basic route planning",
        "PDF download"
      ]
    },
    {
      id: "premium",
      name: "Premium",
      price: "₹99",
      features: [
        "Everything in Basic",
        "Interactive maps",
        "Hotel recommendations",
        "Weather forecasts",
        "24/7 support"
      ],
      popular: true
    },
    {
      id: "luxury",
      name: "Luxury", 
      price: "₹149",
      features: [
        "Everything in Premium",
        "Luxury hotel options",
        "Private tour guides",
        "Custom modifications",
        "Concierge service"
      ]
    }
  ];

  if (!itinerary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading your itinerary...</h2>
          <p className="text-gray-600">Please wait while we prepare your travel plan</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header with Background */}
      <div className="relative bg-gradient-to-r from-primary to-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1448387473223-5c37445527e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Beautiful scenic road"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => setLocation('/')}
                className="flex items-center space-x-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Planning</span>
              </Button>
              <div>
                <h1 className="text-3xl font-bold mb-1">Your Perfect Road Trip</h1>
                <p className="text-blue-100">AI-generated personalized itinerary</p>
              </div>
            </div>
            
            {paymentCompleted && (
              <Button
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-white/20 text-white px-6 py-3"
              >
                <Download className="w-4 h-4 mr-2" />
                {isDownloading ? "Downloading..." : "Download PDF"}
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Itinerary */}
          <div className="lg:col-span-3">
            <ItineraryDisplay itinerary={itinerary} rawJSON={rawJSON} />
          </div>

          {/* Sidebar - Payment */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              {paymentCompleted ? (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Download className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-green-800 mb-2">Payment Successful!</h3>
                    <p className="text-green-600 mb-4">Your complete itinerary is ready</p>
                    <Button
                      onClick={handleDownloadPDF}
                      disabled={isDownloading}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {isDownloading ? "Downloading..." : "Download PDF"}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="overflow-hidden">
                  <div className="relative bg-gradient-to-br from-primary to-blue-600 text-white">
                    <div className="absolute inset-0 opacity-20">
                      <img 
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                        alt="Payment and travel planning"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="relative p-6">
                      <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                          <CreditCard className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Get Complete Access</h3>
                        <p className="text-blue-100">Choose a plan to download your detailed itinerary</p>
                      </div>
                      
                      <div className="space-y-4">
                      {plans.map((plan) => (
                        <div
                          key={plan.id}
                          className={`relative bg-white/10 backdrop-blur-sm rounded-lg p-4 border transition-all hover:bg-white/20 ${
                            plan.popular ? "border-amber-300 border-2" : "border-white/20"
                          }`}
                        >
                          {plan.popular && (
                            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                              <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded-full">
                                POPULAR
                              </span>
                            </div>
                          )}
                          <div className="text-center">
                            <h4 className="font-semibold mb-1">{plan.name}</h4>
                            <div className="text-2xl font-bold mb-3">{plan.price}</div>
                            <ul className="text-xs space-y-1 text-blue-100 mb-4">
                              {plan.features.slice(0, 3).map((feature, idx) => (
                                <li key={idx}>• {feature}</li>
                              ))}
                            </ul>
                            <Button
                              onClick={() => {
                                console.log('Payment button clicked for plan:', plan.id);
                                setSelectedPlan(plan.id);
                                setShowPaymentModal(true);
                              }}
                              className={`w-full font-semibold py-2 px-3 rounded transition-colors ${
                                plan.popular
                                  ? "bg-amber-400 text-amber-900 hover:bg-amber-300"
                                  : "bg-white text-primary hover:bg-blue-50"
                              }`}
                            >
                              Choose {plan.name}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    </CardContent>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentSuccess={handlePaymentSuccess}
        itineraryId={itineraryId}
      />
    </div>
  );
}