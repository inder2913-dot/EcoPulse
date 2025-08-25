import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/layout/header";
import TabNavigation from "@/components/layout/tab-navigation";
import OverviewTab from "@/components/dashboard/overview-tab";
import EndpointsTab from "@/components/dashboard/endpoints-tab";
import CloudTab from "@/components/dashboard/cloud-tab";
import BuildingsTab from "@/components/dashboard/buildings-tab";
import TransportationTab from "@/components/dashboard/transportation-tab";
import InsightsTab from "@/components/dashboard/insights-tab";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-hexaware-gray flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-hexaware-blue rounded-lg flex items-center justify-center mx-auto mb-4">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "endpoints":
        return <EndpointsTab />;
      case "cloud":
        return <CloudTab />;
      case "buildings":
        return <BuildingsTab />;
      case "transportation":
        return <TransportationTab />;
      case "insights":
        return <InsightsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen bg-hexaware-gray relative">
      <Header />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10">
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="mt-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
