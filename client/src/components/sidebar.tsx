import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Route, Map } from "lucide-react";
import { TripInputs } from "@/types/itinerary";

interface SidebarProps {
  onGenerateItinerary: (inputs: TripInputs) => void;
  isLoading: boolean;
}

export function Sidebar({ onGenerateItinerary, isLoading }: SidebarProps) {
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
    { id: "nature", label: "🌿 Nature" },
    { id: "food", label: "🍽️ Food" },
    { id: "adventure", label: "🏔️ Adventure" },
    { id: "culture", label: "🏛️ Culture" },
    { id: "relaxation", label: "🧘 Relaxation" },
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
    <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Map className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">SmartRoadTrip</h1>
            <p className="text-sm text-gray-500">AI-Powered Trip Planner</p>
          </div>
        </div>
      </div>

      {/* Form Inputs */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Starting Location */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">Starting Location</Label>
          <div className="relative">
            <Input
              type="text"
              placeholder="e.g., Bangalore, India"
              value={inputs.startingLocation}
              onChange={(e) => setInputs(prev => ({ ...prev, startingLocation: e.target.value }))}
              className="pl-10"
            />
            <MapPin className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">Budget</Label>
          <RadioGroup
            value={inputs.budget}
            onValueChange={(value) => setInputs(prev => ({ ...prev, budget: value as "low" | "medium" | "high" }))}
            className="space-y-2"
          >
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
              <RadioGroupItem value="low" id="low" />
              <div className="flex-1">
                <Label htmlFor="low" className="font-medium cursor-pointer">Low (₹2,000-5,000/day)</Label>
                <p className="text-xs text-gray-500">Budget-friendly options</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
              <RadioGroupItem value="medium" id="medium" />
              <div className="flex-1">
                <Label htmlFor="medium" className="font-medium cursor-pointer">Medium (₹5,000-10,000/day)</Label>
                <p className="text-xs text-gray-500">Comfortable experience</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
              <RadioGroupItem value="high" id="high" />
              <div className="flex-1">
                <Label htmlFor="high" className="font-medium cursor-pointer">High (₹10,000+/day)</Label>
                <p className="text-xs text-gray-500">Luxury experience</p>
              </div>
            </div>
          </RadioGroup>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">Interests</Label>
          <div className="space-y-2">
            {interestOptions.map((option) => (
              <div key={option.id} className="flex items-center space-x-3">
                <Checkbox
                  id={option.id}
                  checked={inputs.interests.includes(option.id)}
                  onCheckedChange={(checked) => handleInterestChange(option.id, checked as boolean)}
                />
                <Label htmlFor={option.id} className="text-sm text-gray-700 cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Exploration Range */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">Exploration Range</Label>
          <div className="px-3">
            <Slider
              value={explorationRange}
              onValueChange={setExplorationRange}
              max={500}
              min={0}
              step={25}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0 km</span>
              <span className="font-semibold text-primary">{explorationRange[0]} km</span>
              <span>500 km</span>
            </div>
          </div>
        </div>

        {/* Number of People */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">Number of People</Label>
          <Input
            type="number"
            min="1"
            max="10"
            value={inputs.numberOfPeople}
            onChange={(e) => setInputs(prev => ({ ...prev, numberOfPeople: e.target.value }))}
          />
        </div>

        {/* Number of Days */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">Number of Days</Label>
          <Input
            type="number"
            min="1"
            max="14"
            value={inputs.numberOfDays}
            onChange={(e) => setInputs(prev => ({ ...prev, numberOfDays: e.target.value }))}
          />
        </div>

        {/* Daily Travel Hours */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">Daily Travel Hours</Label>
          <div className="px-3">
            <Slider
              value={dailyTravelHours}
              onValueChange={setDailyTravelHours}
              max={12}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1 hr</span>
              <span className="font-semibold text-primary">{dailyTravelHours[0]} hrs</span>
              <span>12 hrs</span>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl"
        >
          <Route className="w-5 h-5 mr-2" />
          {isLoading ? "Generating..." : "Generate Itinerary"}
        </Button>
      </div>
    </div>
  );
}
