import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Download } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface PaymentSectionProps {
  itineraryId: string;
  onPaymentSuccess: () => void;
}

export function PaymentSection({ itineraryId, onPaymentSuccess }: PaymentSectionProps) {
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "processing" | "completed">("pending");
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [isDownloading, setIsDownloading] = useState(false);

  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: "₹49",
      features: [
        "5-day itinerary",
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

  const handlePayment = async (planId: string) => {
    try {
      setPaymentStatus("processing");
      setSelectedPlan(planId);
      
      await apiRequest("POST", `/api/process-payment/${itineraryId}`, {
        plan: planId
      });
      
      setPaymentStatus("completed");
      onPaymentSuccess();
    } catch (error) {
      console.error("Payment failed:", error);
      setPaymentStatus("pending");
      alert("Payment failed. Please try again.");
    }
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
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  if (paymentStatus === "completed") {
    return (
      <Card className="bg-green-50 border-green-200 mt-8">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-green-800 mb-2">Payment Successful!</h3>
            <p className="text-green-600 mb-6">Your itinerary is ready for download</p>
            <Button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg"
            >
              <Download className="w-5 h-5 mr-2" />
              {isDownloading ? "Downloading..." : "Download PDF Itinerary"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-r from-primary to-primary/80 text-white mt-12">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-2">Get Your Complete Itinerary</h3>
          <p className="text-primary-foreground/80">Choose a plan to download your personalized road trip guide</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white/10 backdrop-blur-sm rounded-lg p-6 border transition-all hover:bg-white/20 ${
                plan.popular ? "border-amber-300 border-2" : "border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </span>
                </div>
              )}
              <div className="text-center">
                <h4 className="text-lg font-semibold mb-2">{plan.name}</h4>
                <div className="text-3xl font-bold mb-4">{plan.price}</div>
                <ul className="text-sm space-y-2 text-primary-foreground/80 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>• {feature}</li>
                  ))}
                </ul>
                <Button
                  onClick={() => handlePayment(plan.id)}
                  disabled={paymentStatus === "processing"}
                  className={`w-full font-semibold py-3 px-4 rounded-lg transition-colors ${
                    plan.popular
                      ? "bg-amber-400 text-amber-900 hover:bg-amber-300"
                      : "bg-white text-primary hover:bg-primary-50"
                  }`}
                >
                  {paymentStatus === "processing" && selectedPlan === plan.id
                    ? "Processing..."
                    : `Choose ${plan.name}`}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
