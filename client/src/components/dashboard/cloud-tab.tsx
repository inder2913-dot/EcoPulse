import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { 
  Cloud, 
  Server, 
  Plus, 
  Edit, 
  Trash2, 
  Link,
  Activity 
} from "lucide-react";
import type { CloudResource, Server as ServerType } from "@shared/schema";

export default function CloudTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: cloudResources = [], isLoading: cloudLoading } = useQuery({
    queryKey: ["/api/cloud-resources"],
  });

  const { data: servers = [], isLoading: serversLoading } = useQuery({
    queryKey: ["/api/servers"],
  });

  const handleConnectGCP = () => {
    toast({
      title: "Coming Soon",
      description: "GCP integration will be available in the next update.",
    });
  };

  const handleAddServer = () => {
    toast({
      title: "Coming Soon", 
      description: "Server management form will be available soon.",
    });
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case "aws":
        return "🟠";
      case "azure":
        return "🔵"; 
      case "gcp":
        return "🔴";
      default:
        return "☁️";
    }
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case "aws":
        return "bg-orange-100 text-orange-800";
      case "azure":
        return "bg-blue-100 text-blue-800";
      case "gcp":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getServerTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "web":
        return "bg-blue-100 text-blue-800";
      case "database":
        return "bg-purple-100 text-purple-800";
      case "application":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Mock data for cloud provider integration status
  const providerIntegrations = [
    {
      provider: "aws",
      name: "AWS",
      connected: true,
      computeHours: 15420,
      storage: 2340,
      monthlyCO2e: 89.2,
    },
    {
      provider: "azure", 
      name: "Azure",
      connected: true,
      computeHours: 8750,
      storage: 1890,
      monthlyCO2e: 52.3,
    },
    {
      provider: "gcp",
      name: "GCP", 
      connected: false,
      computeHours: 0,
      storage: 0,
      monthlyCO2e: 0,
    },
  ];

  // Calculate server metrics
  const totalServers = servers.length || 0;
  const totalPowerUsage = servers.reduce((total: any, server: any) => {
    return total + (parseFloat(server.powerConsumption?.toString() || "0") / 1000);
  }, 0) || 0;
  
  const avgUtilization = servers.reduce((total: any, server: any) => {
    return total + parseFloat(server.utilizationPercent?.toString() || "0");
  }, 0) || 0;

  const avgCoolingFactor = servers.reduce((total: any, server: any) => {
    return total + parseFloat(server.coolingFactor?.toString() || "1.3");
  }, 0) || 0;

  if (cloudLoading || serversLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-32 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cloud Provider Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {providerIntegrations.map((integration) => (
          <Card key={integration.provider}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                    {getProviderIcon(integration.provider)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{integration.name}</h3>
                    <p className="text-sm text-gray-500">
                      {integration.connected ? "Connected" : "Not Connected"}
                    </p>
                  </div>
                </div>
                <Badge 
                  className={integration.connected ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}
                >
                  {integration.connected ? "Active" : "Inactive"}
                </Badge>
              </div>
              
              {integration.connected ? (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Compute Hours:</span>
                    <span className="font-medium" data-testid={`text-${integration.provider}-compute`}>
                      {integration.computeHours.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Storage (GB):</span>
                    <span className="font-medium" data-testid={`text-${integration.provider}-storage`}>
                      {integration.storage.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly CO₂e:</span>
                    <span className="font-medium" data-testid={`text-${integration.provider}-co2e`}>
                      {integration.monthlyCO2e} kg
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    onClick={handleConnectGCP}
                    className="text-hexaware-blue border-hexaware-blue hover:bg-blue-50"
                    data-testid={`button-connect-${integration.provider}`}
                  >
                    <Link className="h-4 w-4 mr-2" />
                    Connect Account
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* On-Premises Servers */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>On-Premises Servers</CardTitle>
            <Button
              onClick={handleAddServer}
              className="bg-hexaware-blue hover:bg-blue-700"
              data-testid="button-add-server"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Server
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Server Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900" data-testid="text-total-servers">
                {totalServers}
              </p>
              <p className="text-sm text-gray-600">Total Servers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900" data-testid="text-server-power">
                {totalPowerUsage.toFixed(1)}
              </p>
              <p className="text-sm text-gray-600">kW Power Usage</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900" data-testid="text-cooling-overhead">
                {totalServers > 0 ? ((avgCoolingFactor / totalServers - 1) * 100).toFixed(0) : 0}%
              </p>
              <p className="text-sm text-gray-600">Cooling Overhead</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900" data-testid="text-server-co2e">
                {(totalPowerUsage * 730 * 0.0005).toFixed(1)}
              </p>
              <p className="text-sm text-gray-600">kg CO₂e/month</p>
            </div>
          </div>

          {/* Server List */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Server Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Power (W)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilization
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {servers.map((server: any) => (
                  <tr key={server.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Server className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900" data-testid={`text-server-name-${server.id}`}>
                            {server.name}
                          </div>
                          {server.location && (
                            <div className="text-sm text-gray-500">{server.location}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={getServerTypeColor(server.type)}>
                        {server.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {server.powerConsumption || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-hexaware-green h-2 rounded-full" 
                            style={{ width: `${server.utilizationPercent || 0}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-900">
                          {server.utilizationPercent || 0}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={server.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                        {server.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-hexaware-blue hover:text-blue-900"
                        data-testid={`button-edit-server-${server.id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-900"
                        data-testid={`button-delete-server-${server.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {servers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                      No servers found. Add your first server to start tracking.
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
