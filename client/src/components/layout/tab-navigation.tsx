import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  Laptop, 
  Cloud, 
  Building, 
  Car, 
  Lightbulb 
} from "lucide-react";

interface Tab {
  id: string;
  label: string;
  icon: any;
}

const tabs: Tab[] = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "endpoints", label: "Endpoints", icon: Laptop },
  { id: "cloud", label: "Servers & Cloud", icon: Cloud },
  { id: "buildings", label: "Buildings & Facilities", icon: Building },
  { id: "transportation", label: "Transportation", icon: Car },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors",
                  isActive
                    ? "border-hexaware-blue text-hexaware-blue"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
                data-testid={`button-tab-${tab.id}`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
