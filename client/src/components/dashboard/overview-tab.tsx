import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowDown, ArrowUp, TrendingDown, TrendingUp, Target, Zap, BarChart3, Calendar, Users } from "lucide-react";
import EmissionsTrendChart from "@/components/charts/emissions-trend-chart";
import CategoryPieChart from "@/components/charts/category-pie-chart";
import WorldEmissionsMap from "@/components/charts/world-emissions-map";

export default function OverviewTab() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: emissionsTrend } = useQuery({
    queryKey: ["/api/emissions/trend"],
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

  // Mock data structure - in real app this would come from the API
  const kpiData = {
    totalCO2e: (metrics as any)?.totalCO2e || 2847,
    monthlyCO2e: 237,
    targetProgress: 78,
    carbonIntensity: 4.2,
    yearOverYearChange: -12.5,
    monthOverMonthChange: 8.2,
  };

  const categoryBreakdown = [
    {
      name: "Servers & Cloud",
      description: "AWS, Azure, GCP workloads",
      emissions: 1247,
      percentage: 43.8,
      color: "#3b82f6",
      bgClass: "bg-blue-500",
    },
    {
      name: "Buildings & Facilities", 
      description: "HVAC, lighting, water usage",
      emissions: 892,
      percentage: 31.3,
      color: "#ef4444",
      bgClass: "bg-red-500",
    },
    {
      name: "Transportation",
      description: "Employee commuting, business travel", 
      emissions: 485,
      percentage: 17.0,
      color: "#f59e0b",
      bgClass: "bg-yellow-500",
    },
    {
      name: "Endpoints",
      description: "Laptops, desktops, mobile devices",
      emissions: 223,
      percentage: 7.8,
      color: "#10b981",
      bgClass: "bg-green-500",
    },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card className="modern-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Total CO₂e (YTD)</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="text-total-co2e">
                  {kpiData.totalCO2e.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">metric tons</p>
              </div>
              <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center shadow-lg">
                <BarChart3 className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <ArrowDown className="h-4 w-4 text-hexaware-green mr-1" />
              <span className="text-sm text-hexaware-green">{Math.abs(kpiData.yearOverYearChange)}%</span>
              <span className="text-sm text-gray-500 ml-1">vs last year</span>
            </div>
          </CardContent>
        </Card>

        <Card className="modern-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Monthly CO₂e</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="text-monthly-co2e">
                  {kpiData.monthlyCO2e}
                </p>
                <p className="text-xs text-gray-500">metric tons</p>
              </div>
              <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <Calendar className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <ArrowUp className="h-4 w-4 text-hexaware-red mr-1" />
              <span className="text-sm text-hexaware-red">{kpiData.monthOverMonthChange}%</span>
              <span className="text-sm text-gray-500 ml-1">vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="modern-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Target Progress</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="text-target-progress">
                  {kpiData.targetProgress}%
                </p>
                <p className="text-xs text-gray-500">of 25% reduction</p>
              </div>
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                <Target className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <Progress value={kpiData.targetProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="modern-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Carbon Intensity</p>
                <p className="text-3xl font-bold text-gray-900" data-testid="text-carbon-intensity">
                  {kpiData.carbonIntensity}
                </p>
                <p className="text-xs text-gray-500">tCO₂e per employee</p>
              </div>
              <div className="w-14 h-14 bg-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                <Users className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className="text-sm text-gray-500">Industry avg: 5.1</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>CO₂e Emissions Trend</CardTitle>
              <select className="text-sm border border-gray-300 rounded-md px-3 py-1">
                <option>Last 12 months</option>
                <option>Last 6 months</option>
                <option>YTD</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <EmissionsTrendChart data={emissionsTrend as any} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Emissions by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <CategoryPieChart data={categoryBreakdown} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* World Emissions Map */}
      <Card>
        <CardHeader>
          <CardTitle>Global CO₂ Emissions by Country</CardTitle>
          <CardDescription>Interactive world map showing carbon emissions in metric tons</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <WorldEmissionsMap />
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Emission Sources Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categoryBreakdown.map((category, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 ${category.bgClass} rounded-full`}></div>
                  <div>
                    <h4 className="font-medium text-gray-900" data-testid={`text-category-${index}`}>
                      {category.name}
                    </h4>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900" data-testid={`text-emissions-${index}`}>
                    {category.emissions.toLocaleString()} tCO₂e
                  </p>
                  <p className="text-sm text-gray-500">{category.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
