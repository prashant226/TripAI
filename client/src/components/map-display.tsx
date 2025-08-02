import { Card } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface MapDisplayProps {
  coordinates: string[];
  dayNumber: number;
  locations: string[];
}

export function MapDisplay({ coordinates, dayNumber, locations }: MapDisplayProps) {
  // This is a placeholder for the map display
  // In a real implementation, you would use a mapping library like Leaflet or Google Maps
  
  return (
    <Card className="mt-6">
      <div className="p-4">
        <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
          <MapPin className="w-4 h-4 mr-2 text-primary" />
          Route Map - Day {dayNumber}
        </h5>
        <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg h-64 overflow-hidden border border-gray-200 flex items-center justify-center">
          <div className="text-center text-gray-600">
            <MapPin className="w-12 h-12 mx-auto mb-2 text-primary/60" />
            <p className="text-lg font-semibold">Interactive Route Map</p>
            <p className="text-sm opacity-90">{locations.join(" → ")}</p>
            <div className="mt-4 space-y-1">
              {coordinates.map((coord, idx) => (
                <div key={idx} className="text-xs bg-white/50 rounded px-2 py-1 inline-block mx-1">
                  📍 {coord}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
