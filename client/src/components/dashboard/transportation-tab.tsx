import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { 
  Car, 
  Plane, 
  Bus, 
  MapPin,
  Plus,
  Upload
} from "lucide-react";
import TransportationForm from "@/components/forms/transportation-form";
import TransportationChart from "@/components/charts/transportation-chart";
import CsvUpload from "@/components/upload/csv-upload";
import type { Transportation } from "@shared/schema";

export default function TransportationTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showTransportationForm, setShowTransportationForm] = useState(false);
  const [showCsvUpload, setShowCsvUpload] = useState(false);

  const { data: transportation = [], isLoading } = useQuery({
    queryKey: ["/api/transportation"],
  });

  const handleAddTransportation = () => {
    setShowTransportationForm(true);
  };

  const handleCsvUpload = () => {
    setShowCsvUpload(true);
  };

  // Calculate metrics
  const totalMiles = transportation?.reduce((total, transport) => {
    return total + parseFloat(transport.distanceMiles?.toString() || "0");
  }, 0) || 0;

  const flightMiles = transportation?.filter(t => t.transportationType === 'business_flight')
    .reduce((total, transport) => {
      return total + parseFloat(transport.distanceMiles?.toString() || "0");
    }, 0) || 0;

  const publicTransportMiles = transportation?.filter(t => t.transportationType === 'public_transport')
    .reduce((total, transport) => {
      return total + parseFloat(transport.distanceMiles?.toString() || "0");
    }, 0) || 0;

  const personalVehicleMiles = transportation?.filter(t => t.transportationType === 'personal_vehicle')
    .reduce((total, transport) => {
      return total + parseFloat(transport.distanceMiles?.toString() || "0");
    }, 0) || 0;

  // Simplified CO2e calculation (kg CO2e per mile by transport type)
  const emissionFactors = {
    personal_vehicle: 0.411, // gasoline car average
    public_transport: 0.089, // bus average
    business_flight: 0.255, // commercial flight average
    taxi_rideshare: 0.411,
  };

  const totalCO2e = transportation?.reduce((total, transport) => {
    const miles = parseFloat(transport.distanceMiles?.toString() || "0");
    const factor = emissionFactors[transport.transportationType] || 0.411;
    return total + (miles * factor);
  }, 0) || 0;

  const flights = transportation?.filter(t => t.transportationType === 'business_flight').length || 0;

  // Group transportation data for chart
  const transportationByType = transportation?.reduce((acc, transport) => {
    const type = transport.transportationType;
    const miles = parseFloat(transport.distanceMiles?.toString() || "0");
    acc[type] = (acc[type] || 0) + miles;
    return acc;
  }, {} as Record<string, number>) || {};

  const chartData = Object.entries(transportationByType).map(([type, miles]) => ({
    type: type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    miles,
    co2e: miles * (emissionFactors[type as keyof typeof emissionFactors] || 0.411),
  }));

  const commutingPatterns = [
    {
      name: "Personal Vehicle",
      icon: Car,
      miles: personalVehicleMiles,
      percentage: totalMiles > 0 ? (personalVehicleMiles / totalMiles * 100).toFixed(1) : "0",
      color: "text-hexaware-red",
    },
    {
      name: "Public Transport", 
      icon: Bus,
      miles: publicTransportMiles,
      percentage: totalMiles > 0 ? (publicTransportMiles / totalMiles * 100).toFixed(1) : "0",
      color: "text-hexaware-green",
    },
    {
      name: "Business Flights",
      icon: Plane,
      miles: flightMiles,
      percentage: totalMiles > 0 ? (flightMiles / totalMiles * 100).toFixed(1) : "0",
      color: "text-hexaware-yellow",
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Transportation Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Miles</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-total-miles">
                  {totalMiles.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">this year</p>
              </div>
              <MapPin className="h-8 w-8 text-hexaware-blue" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Flights Taken</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-flights-taken">
                  {flights}
                </p>
                <p className="text-xs text-gray-500">this year</p>
              </div>
              <Plane className="h-8 w-8 text-hexaware-yellow" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Public Transport</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-public-transport-miles">
                  {publicTransportMiles.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">miles this year</p>
              </div>
              <Bus className="h-8 w-8 text-hexaware-green" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Transport CO₂e</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-transport-co2e">
                  {totalCO2e.toFixed(0)}
                </p>
                <p className="text-xs text-gray-500">kg this year</p>
              </div>
              <svg className="h-8 w-8 text-hexaware-red" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Patterns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Transportation Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <TransportationChart data={chartData} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Employee Commuting Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {commutingPatterns.map((pattern, index) => {
                const Icon = pattern.icon;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon className={`h-5 w-5 ${pattern.color}`} />
                      <span className="text-sm font-medium text-gray-900">{pattern.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {pattern.miles.toLocaleString()} miles
                      </p>
                      <p className="text-xs text-gray-500">{pattern.percentage}%</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3">
        <Button
          variant="outline"
          onClick={handleCsvUpload}
          data-testid="button-upload-csv"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload CSV
        </Button>
        <Button
          onClick={handleAddTransportation}
          className="bg-hexaware-blue hover:bg-blue-700"
          data-testid="button-add-transportation"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Transportation Data
        </Button>
      </div>

      {/* Transportation Form Modal */}
      {showTransportationForm && (
        <TransportationForm
          onClose={() => setShowTransportationForm(false)}
          onSuccess={() => {
            setShowTransportationForm(false);
            queryClient.invalidateQueries({ queryKey: ["/api/transportation"] });
          }}
        />
      )}

      {/* CSV Upload Modal */}
      {showCsvUpload && (
        <CsvUpload
          uploadType="transportation"
          onClose={() => setShowCsvUpload(false)}
          onSuccess={() => {
            setShowCsvUpload(false);
            queryClient.invalidateQueries({ queryKey: ["/api/transportation"] });
          }}
        />
      )}
    </div>
  );
}
