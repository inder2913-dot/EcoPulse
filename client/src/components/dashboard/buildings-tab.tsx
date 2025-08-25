import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { 
  Building, 
  Zap, 
  Droplets, 
  Download, 
  Plus, 
  Edit, 
  Trash2 
} from "lucide-react";
import type { Building as BuildingType } from "@shared/schema";

export default function BuildingsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: buildings = [], isLoading } = useQuery({
    queryKey: ["/api/buildings"],
  });

  const handleAddBuilding = () => {
    toast({
      title: "Coming Soon",
      description: "Building management form will be available soon.",
    });
  };

  const handleExportBuildings = () => {
    if (!buildings) return;
    
    const csvContent = [
      "Name,Location,Square Feet,HVAC (kWh),Lighting (kWh),Water (gal),Monthly CO2e",
      ...buildings.map(building => 
        `${building.name},${building.location},${building.squareFootage || ''},${building.hvacEnergyKwh || ''},${building.lightingEnergyKwh || ''},${building.waterUsageGallons || ''},${calculateMonthlyCO2e(building)}`
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'buildings.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const calculateMonthlyCO2e = (building: BuildingType) => {
    const hvacKwh = parseFloat(building.hvacEnergyKwh?.toString() || "0");
    const lightingKwh = parseFloat(building.lightingEnergyKwh?.toString() || "0");
    const waterGal = parseFloat(building.waterUsageGallons?.toString() || "0");
    
    // Simplified calculation: 
    // Electricity: 0.5 kg CO2e/kWh
    // Water: 0.002 kg CO2e/gallon
    const electricityEmissions = (hvacKwh + lightingKwh) * 0.5;
    const waterEmissions = waterGal * 0.002;
    
    return (electricityEmissions + waterEmissions).toFixed(1);
  };

  // Calculate summary metrics
  const totalBuildings = buildings?.length || 0;
  const totalEnergyUsage = buildings?.reduce((total, building) => {
    const hvac = parseFloat(building.hvacEnergyKwh?.toString() || "0");
    const lighting = parseFloat(building.lightingEnergyKwh?.toString() || "0");
    return total + hvac + lighting;
  }, 0) || 0;

  const totalWaterUsage = buildings?.reduce((total, building) => {
    return total + parseFloat(building.waterUsageGallons?.toString() || "0");
  }, 0) || 0;

  const totalCO2e = buildings?.reduce((total, building) => {
    return total + parseFloat(calculateMonthlyCO2e(building));
  }, 0) || 0;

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
      {/* Buildings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Buildings</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-total-buildings">
                  {totalBuildings}
                </p>
              </div>
              <Building className="h-8 w-8 text-hexaware-blue" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Energy Usage</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-buildings-energy">
                  {totalEnergyUsage.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">kWh this month</p>
              </div>
              <Zap className="h-8 w-8 text-hexaware-yellow" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Water Usage</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-buildings-water">
                  {totalWaterUsage.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">gallons this month</p>
              </div>
              <Droplets className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Buildings CO₂e</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-buildings-co2e">
                  {totalCO2e.toFixed(0)}
                </p>
                <p className="text-xs text-gray-500">kg this month</p>
              </div>
              <svg className="h-8 w-8 text-hexaware-red" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Building Details Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Building Facilities</CardTitle>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleExportBuildings}
                data-testid="button-export-buildings"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                onClick={handleAddBuilding}
                className="bg-hexaware-blue hover:bg-blue-700"
                data-testid="button-add-building"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Building
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Building
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sq Ft
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    HVAC (kWh)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lighting (kWh)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Water (gal)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monthly CO₂e
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {buildings?.map((building) => (
                  <tr key={building.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Building className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900" data-testid={`text-building-name-${building.id}`}>
                            {building.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            Building ID: {building.id.slice(0, 8)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {building.location}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {building.squareFootage?.toLocaleString() || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {building.hvacEnergyKwh ? parseFloat(building.hvacEnergyKwh.toString()).toLocaleString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {building.lightingEnergyKwh ? parseFloat(building.lightingEnergyKwh.toString()).toLocaleString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {building.waterUsageGallons ? parseFloat(building.waterUsageGallons.toString()).toLocaleString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {calculateMonthlyCO2e(building)} kg
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-hexaware-blue hover:text-blue-900"
                        data-testid={`button-edit-building-${building.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-900"
                        data-testid={`button-delete-building-${building.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {(!buildings || buildings.length === 0) && (
                  <tr>
                    <td colSpan={8} className="px-6 py-4 text-center text-gray-500">
                      No buildings found. Add your first building to start tracking.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
