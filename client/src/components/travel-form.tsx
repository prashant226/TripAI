import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { TripInputs } from "@/types/itinerary";

interface TravelFormProps {
  onGenerateItinerary: (inputs: TripInputs) => void;
  isLoading: boolean;
}

export function TravelForm({ onGenerateItinerary, isLoading }: TravelFormProps) {
  const [inputs, setInputs] = useState<TripInputs>({
    startingLocation: "",
    budget: "medium",
    interests: [],
    explorationRange: "250",
    numberOfPeople: "2",
    numberOfDays: "5",
    dailyTravelHours: "6",
  });

  const [explorationRange, setExplorationRange] = useState([250]);
  const [dailyTravelHours, setDailyTravelHours] = useState([6]);

  const interestOptions = [
    { id: "nature", label: "🌿 Nature & Wildlife" },
    { id: "food", label: "🍽️ Local Cuisine" },
    { id: "adventure", label: "🏔️ Adventure Sports" },
    { id: "culture", label: "🏛️ Culture & Heritage" },
    { id: "relaxation", label: "🧘 Relaxation & Wellness" },
  ];

  const handleInterestChange = (interestId: string, checked: boolean) => {
    setInputs(prev => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interestId]
        : prev.interests.filter(id => id !== interestId)
    }));
  };

  const handleSubmit = () => {
    if (!inputs.startingLocation.trim()) {
      alert("Please enter a starting location");
      return;
    }
    if (inputs.interests.length === 0) {
      alert("Please select at least one interest");
      return;
    }
    onGenerateItinerary({
      ...inputs,
      explorationRange: explorationRange[0].toString(),
      dailyTravelHours: dailyTravelHours[0].toString(),
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Starting Location */}
      <div className="space-y-3">
        <Label htmlFor="startingLocation" className="text-base font-semibold">
          Starting Location
        </Label>
        <Input
          id="startingLocation"
          placeholder="e.g., Bangalore, Mumbai, Delhi"
          value={inputs.startingLocation}
          onChange={(e) => setInputs(prev => ({ ...prev, startingLocation: e.target.value }))}
          className="h-12"
        />
      </div>

      {/* Budget */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Budget Range</Label>
        <RadioGroup
          value={inputs.budget}
          onValueChange={(value) => setInputs(prev => ({ ...prev, budget: value as "low" | "medium" | "high" }))}
          className="space-y-3"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="low" id="low" />
            <Label htmlFor="low">💰 Budget-Friendly</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="medium" id="medium" />
            <Label htmlFor="medium">💳 Moderate</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="high" id="high" />
            <Label htmlFor="high">💎 Luxury</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Trip Duration */}
      <div className="space-y-3">
        <Label htmlFor="numberOfDays" className="text-base font-semibold">
          Trip Duration (Days)
        </Label>
        <Input
          id="numberOfDays"
          type="number"
          min="1"
          max="14"
          value={inputs.numberOfDays}
          onChange={(e) => setInputs(prev => ({ ...prev, numberOfDays: e.target.value }))}
          className="h-12"
        />
      </div>

      {/* Group Size */}
      <div className="space-y-3">
        <Label htmlFor="numberOfPeople" className="text-base font-semibold">
          Number of People
        </Label>
        <Input
          id="numberOfPeople"
          type="number"
          min="1"
          max="10"
          value={inputs.numberOfPeople}
          onChange={(e) => setInputs(prev => ({ ...prev, numberOfPeople: e.target.value }))}
          className="h-12"
        />
      </div>

      {/* Exploration Range */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">
          Exploration Range: {explorationRange[0]} km
        </Label>
        <Slider
          value={explorationRange}
          onValueChange={setExplorationRange}
          max={500}
          min={50}
          step={25}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-gray-500">
          <span>50km</span>
          <span>500km</span>
        </div>
      </div>

      {/* Daily Travel Hours */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">
          Daily Travel: {dailyTravelHours[0]} hours
        </Label>
        <Slider
          value={dailyTravelHours}
          onValueChange={setDailyTravelHours}
          max={12}
          min={2}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-gray-500">
          <span>2 hours</span>
          <span>12 hours</span>
        </div>
      </div>

      {/* Interests - Full Width */}
      <div className="md:col-span-2 lg:col-span-3 space-y-4">
        <Label className="text-base font-semibold">Your Interests</Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {interestOptions.map((interest) => (
            <Card key={interest.id} className="cursor-pointer hover:bg-gray-50 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={interest.id}
                    checked={inputs.interests.includes(interest.id)}
                    onCheckedChange={(checked) => handleInterestChange(interest.id, checked as boolean)}
                  />
                  <Label htmlFor={interest.id} className="cursor-pointer flex-1">
                    {interest.label}
                  </Label>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Generate Button - Full Width */}
      <div className="md:col-span-2 lg:col-span-3 pt-6">
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full h-14 text-lg bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating Your Perfect Trip...
            </>
          ) : (
            "Generate My Road Trip ✨"
          )}
        </Button>
      </div>
    </div>
  );
}