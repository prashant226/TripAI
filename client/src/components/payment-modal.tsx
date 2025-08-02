import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle, CreditCard, Shield, Star, Download } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  itineraryId: string;
}

const PaymentPlans = [
  {
    id: "basic",
    name: "Basic Plan",
    price: "₹49",
    features: [
      "3-day itinerary",
      "Basic recommendations",
      "Standard PDF export",
      "Email support"
    ],
    color: "bg-green-50 border-green-200",
    buttonColor: "bg-green-600 hover:bg-green-700"
  },
  {
    id: "premium",
    name: "Premium Plan",
    price: "₹99",
    features: [
      "7-day itinerary",
      "Detailed recommendations",
      "Enhanced PDF with maps",
      "Priority support",
      "Custom route optimization"
    ],
    color: "bg-blue-50 border-blue-200",
    buttonColor: "bg-blue-600 hover:bg-blue-700",
    popular: true
  },
  {
    id: "luxury",
    name: "Luxury Plan",
    price: "₹149",
    features: [
      "14-day itinerary",
      "Premium accommodations",
      "Luxury dining recommendations",
      "24/7 concierge support",
      "Personal travel advisor",
      "Exclusive experiences"
    ],
    color: "bg-purple-50 border-purple-200",
    buttonColor: "bg-purple-600 hover:bg-purple-700"
  }
];

export function PaymentModal({ open, onClose, onPaymentSuccess, itineraryId }: PaymentModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [step, setStep] = useState<"plan" | "payment" | "processing" | "success">("plan");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });
  const { toast } = useToast();

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setStep("payment");
  };

  const handlePayment = async () => {
    if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
      toast({
        title: "Incomplete Details",
        description: "Please fill in all card details",
        variant: "destructive"
      });
      return;
    }

    setStep("processing");

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Process payment
      const response = await apiRequest("POST", "/api/process-payment", {
        itineraryId,
        plan: selectedPlan,
        amount: PaymentPlans.find(p => p.id === selectedPlan)?.price.replace("₹", "") || "49"
      });

      if (response.ok) {
        setStep("success");
        setTimeout(() => {
          onPaymentSuccess();
          onClose();
        }, 2000);
      } else {
        throw new Error("Payment failed");
      }
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an issue processing your payment. Please try again.",
        variant: "destructive"
      });
      setStep("payment");
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {step === "plan" && "Choose Your Plan"}
            {step === "payment" && "Payment Details"}
            {step === "processing" && "Processing Payment"}
            {step === "success" && "Payment Successful!"}
          </DialogTitle>
          <DialogDescription>
            {step === "plan" && "Select the perfect plan for your road trip adventure"}
            {step === "payment" && "Secure payment powered by industry-standard encryption"}
            {step === "processing" && "Please wait while we process your payment..."}
            {step === "success" && "Your itinerary is now ready for download!"}
          </DialogDescription>
        </DialogHeader>

        {step === "plan" && (
          <div className="grid gap-6 md:grid-cols-3 py-6">
            {PaymentPlans.map((plan) => (
              <Card key={plan.id} className={`relative cursor-pointer transition-all hover:shadow-lg ${plan.color} ${selectedPlan === plan.id ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-white">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-primary">{plan.price}</div>
                  <CardDescription>Perfect for your travel needs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.buttonColor} text-white`}
                    onClick={() => handlePlanSelect(plan.id)}
                  >
                    Select Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {step === "payment" && (
          <div className="py-6 space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Selected Plan:</span>
                <span className="text-lg font-bold text-primary">
                  {PaymentPlans.find(p => p.id === selectedPlan)?.name} - {PaymentPlans.find(p => p.id === selectedPlan)?.price}
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-green-600">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium">Secure SSL Encrypted Payment</span>
              </div>
              
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="John Doe"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <div className="relative">
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails(prev => ({ ...prev, number: formatCardNumber(e.target.value) }))}
                      maxLength={19}
                    />
                    <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails(prev => ({ ...prev, expiry: formatExpiry(e.target.value) }))}
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails(prev => ({ ...prev, cvv: e.target.value.replace(/\D/g, '') }))}
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button variant="outline" onClick={() => setStep("plan")} className="flex-1">
                  Back to Plans
                </Button>
                <Button onClick={handlePayment} className="flex-1 bg-primary hover:bg-primary/90">
                  Complete Payment
                </Button>
              </div>
            </div>
          </div>
        )}

        {step === "processing" && (
          <div className="py-12 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Processing Your Payment</h3>
            <p className="text-gray-600">Please don't close this window...</p>
          </div>
        )}

        {step === "success" && (
          <div className="py-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-green-600 mb-2">Payment Successful!</h3>
            <p className="text-gray-600 mb-4">Your itinerary is now available for download</p>
            <div className="flex items-center justify-center space-x-2 text-primary">
              <Download className="w-5 h-5" />
              <span>Preparing your PDF...</span>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}