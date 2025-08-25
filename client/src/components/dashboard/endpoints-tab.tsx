import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Laptop, Dock, Smartphone, Download, Plus, Edit, Trash2, Zap } from "lucide-react";
import DeviceForm from "@/components/forms/device-form";
import type { Device } from "@shared/schema";

export default function EndpointsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showDeviceForm, setShowDeviceForm] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);

  const { data: devices = [], isLoading } = useQuery({
    queryKey: ["/api/devices"],
  });

  const deleteDeviceMutation = useMutation({
    mutationFn: async (deviceId: string) => {
      await apiRequest("DELETE", `/api/devices/${deviceId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/devices"] });
      toast({
        title: "Success",
        description: "Device deleted successfully",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized", 
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete device",
        variant: "destructive",
      });
    },
  });

  const handleAddDevice = () => {
    setEditingDevice(null);
    setShowDeviceForm(true);
  };

  const handleEditDevice = (device: Device) => {
    setEditingDevice(device);
    setShowDeviceForm(true);
  };

  const handleDeleteDevice = (deviceId: string) => {
    if (confirm("Are you sure you want to delete this device?")) {
      deleteDeviceMutation.mutate(deviceId);
    }
  };

  const handleExportDevices = () => {
    if (!devices) return;
    
    const csvContent = [
      "Name,Type,Serial Number,User,Power (W),Usage Hours,Monthly CO2e",
      ...devices.map(device => 
        `${device.name},${device.type},${device.serialNumber || ''},${device.userId || ''},${device.powerConsumption || ''},${device.usageHours || ''},${calculateMonthlyCO2e(device)}`
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'devices.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const calculateMonthlyCO2e = (device: Device) => {
    if (!device.powerConsumption || !device.usageHours) return 0;
    // Simplified calculation: power (W) * usage hours * 30 days * 0.0005 kg CO2e/Wh
    return ((parseFloat(device.powerConsumption.toString()) * parseFloat(device.usageHours.toString()) * 30 * 0.0005) / 1000).toFixed(1);
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "laptop":
        return <Laptop className="h-5 w-5" />;
      case "desktop": 
        return <Dock className="h-5 w-5" />;
      case "mobile":
      case "tablet":
        return <Smartphone className="h-5 w-5" />;
      default:
        return <Laptop className="h-5 w-5" />;
    }
  };

  const getDeviceTypeColor = (type: string) => {
    switch (type) {
      case "laptop":
        return "bg-blue-100 text-blue-800";
      case "desktop":
        return "bg-green-100 text-green-800"; 
      case "mobile":
        return "bg-purple-100 text-purple-800";
      case "tablet":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Calculate summary metrics
  const totalDevices = devices.length || 0;
  const devicesByType = devices.reduce((acc: any, device: any) => {
    acc[device.type] = (acc[device.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const totalEnergyConsumption = devices.reduce((total: any, device: any) => {
    if (!device.powerConsumption || !device.usageHours) return total;
    return total + (parseFloat(device.powerConsumption.toString()) * parseFloat(device.usageHours.toString()) * 30 / 1000);
  }, 0) || 0;

  const totalCO2e = devices.reduce((total: any, device: any) => {
    return total + parseFloat(calculateMonthlyCO2e(device) || '0');
  }, 0) || 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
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
      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Devices</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-total-devices">
                  {totalDevices}
                </p>
              </div>
              <Laptop className="h-8 w-8 text-hexaware-blue" />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Laptops:</span>
                <span className="font-medium">{devicesByType.laptop || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Desktops:</span>
                <span className="font-medium">{devicesByType.desktop || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Mobile:</span>
                <span className="font-medium">{(devicesByType.mobile || 0) + (devicesByType.tablet || 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600">Energy Consumption</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-energy-consumption">
                  {totalEnergyConsumption.toFixed(1)}
                </p>
                <p className="text-xs text-gray-500">kWh this month</p>
              </div>
              <Zap className="h-8 w-8 text-hexaware-yellow" />
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-500">
                Avg per device: {totalDevices > 0 ? (totalEnergyConsumption / totalDevices).toFixed(1) : 0} kWh
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600">CO₂e from Endpoints</p>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-endpoints-co2e">
                  {totalCO2e.toFixed(0)}
                </p>
                <p className="text-xs text-gray-500">kg this month</p>
              </div>
              <svg className="h-8 w-8 text-hexaware-red" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-500">
                {totalCO2e > 0 ? (totalCO2e / totalDevices).toFixed(1) : 0} kg per device
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Management Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Device Inventory</CardTitle>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleExportDevices}
                data-testid="button-export-devices"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                onClick={handleAddDevice}
                className="bg-hexaware-blue hover:bg-blue-700"
                data-testid="button-add-device"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Device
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
                    Device
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Usage (hrs/day)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Power (W)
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
                {devices?.map((device) => (
                  <tr key={device.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="text-gray-400 mr-3">
                          {getDeviceIcon(device.type)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900" data-testid={`text-device-name-${device.id}`}>
                            {device.name}
                          </div>
                          {device.serialNumber && (
                            <div className="text-sm text-gray-500">{device.serialNumber}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={getDeviceTypeColor(device.type)}>
                        {device.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {device.usageHours || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {device.powerConsumption || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {calculateMonthlyCO2e(device)} kg
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditDevice(device)}
                        className="text-hexaware-blue hover:text-blue-900"
                        data-testid={`button-edit-device-${device.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteDevice(device.id)}
                        className="text-red-600 hover:text-red-900"
                        data-testid={`button-delete-device-${device.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {(!devices || devices.length === 0) && (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                      No devices found. Add your first device to start tracking.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Device Form Modal */}
      {showDeviceForm && (
        <DeviceForm
          device={editingDevice}
          onClose={() => setShowDeviceForm(false)}
          onSuccess={() => {
            setShowDeviceForm(false);
            queryClient.invalidateQueries({ queryKey: ["/api/devices"] });
          }}
        />
      )}
    </div>
  );
}
