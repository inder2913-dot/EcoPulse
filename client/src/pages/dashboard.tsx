import { useState } from "react";
import Header from "@/components/layout/header";
import TabNavigation from "@/components/layout/tab-navigation";
import OverviewTab from "@/components/dashboard/overview-tab";
import EndpointsTab from "@/components/dashboard/endpoints-tab";
import CloudTab from "@/components/dashboard/cloud-tab";
import BuildingsTab from "@/components/dashboard/buildings-tab";
import TransportationTab from "@/components/dashboard/transportation-tab";
import InsightsTab from "@/components/dashboard/insights-tab";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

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
