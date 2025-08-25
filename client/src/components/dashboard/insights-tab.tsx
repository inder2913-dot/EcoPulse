import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  Leaf, 
  Zap, 
  Recycle, 
  TrendingUp, 
  ArrowDown, 
  Target,
  AlertTriangle,
  Trophy
} from "lucide-react";

export default function InsightsTab() {
  const { toast } = useToast();

  const { data: metrics } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: emissions } = useQuery({
    queryKey: ["/api/emissions"],
  });

  // Mock sustainability score calculation based on emissions data
  const sustainabilityScore = 78;

  const scoreComponents = [
    {
      name: "Carbon Reduction",
      score: "A-",
      icon: Leaf,
      color: "text-hexaware-green bg-green-50",
    },
    {
      name: "Energy Efficiency", 
      score: "B+",
      icon: Zap,
      color: "text-hexaware-blue bg-blue-50",
    },
    {
      name: "Resource Usage",
      score: "B",
      icon: Recycle,
      color: "text-hexaware-yellow bg-yellow-50",
    },
    {
      name: "Trend Progress",
      score: "A",
      icon: TrendingUp,
      color: "text-purple-600 bg-purple-50",
    },
  ];

  const priorityRecommendations = [
    {
      title: "Migrate Cloud Workloads to Green Data Centers",
      description: "Switch 20% of AWS and Azure workloads to renewable-powered data centers to reduce carbon footprint.",
      impact: "High Impact",
      savings: "247 tCO₂e annually",
      effort: "Medium effort",
      priority: "high",
    },
    {
      title: "Optimize HVAC Systems",
      description: "Implement smart HVAC controls and increase temperature set-points by 2°F to reduce energy consumption.",
      impact: "High Impact", 
      savings: "189 tCO₂e annually",
      effort: "Low effort",
      priority: "high",
    },
    {
      title: "Promote Remote Work Days",
      description: "Implement 2 remote work days per week to reduce commuting emissions by 40%.",
      impact: "Medium Impact",
      savings: "114 tCO₂e annually", 
      effort: "Low effort",
      priority: "medium",
    },
  ];

  const performanceInsights = [
    {
      type: "success",
      icon: ArrowDown,
      title: "Emission Reduction Progress",
      description: "You're ahead of your 25% reduction target with a 28% decrease compared to last year.",
      bgColor: "bg-green-50 border-green-200",
      iconColor: "text-green-600",
      textColor: "text-green-900",
    },
    {
      type: "info",
      icon: Target,
      title: "Industry Benchmark",
      description: "Your carbon intensity of 4.2 tCO₂e per employee is 18% below industry average of 5.1.",
      bgColor: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600", 
      textColor: "text-blue-900",
    },
    {
      type: "warning",
      icon: AlertTriangle,
      title: "Areas for Improvement",
      description: "Transportation emissions increased by 8.2% this month. Consider promoting carpooling or public transport incentives.",
      bgColor: "bg-yellow-50 border-yellow-200",
      iconColor: "text-yellow-600",
      textColor: "text-yellow-900",
    },
    {
      type: "achievement",
      icon: Trophy,
      title: "Achievement Unlocked",
      description: "Congratulations! You've achieved a 15% reduction in server energy consumption through optimization.",
      bgColor: "bg-purple-50 border-purple-200",
      iconColor: "text-purple-600",
      textColor: "text-purple-900",
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-hexaware-red";
      case "medium":
        return "border-hexaware-yellow";
      case "low":
        return "border-hexaware-green";
      default:
        return "border-gray-300";
    }
  };

  const getImpactBadgeColor = (impact: string) => {
    switch (impact) {
      case "High Impact":
        return "bg-red-100 text-red-800";
      case "Medium Impact":
        return "bg-yellow-100 text-yellow-800";
      case "Low Impact":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Sustainability Score Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Sustainability Score</h3>
              <p className="text-sm text-gray-600">Based on industry benchmarks and reduction targets</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-hexaware-green" data-testid="text-sustainability-score">
                {sustainabilityScore}
              </div>
              <div className="text-sm text-gray-500">out of 100</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {scoreComponents.map((component, index) => {
              const Icon = component.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-2 rounded-full flex items-center justify-center ${component.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-lg font-semibold text-gray-900" data-testid={`text-score-${index}`}>
                    {component.score}
                  </div>
                  <div className="text-xs text-gray-600">{component.name}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations and Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Priority Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {priorityRecommendations.map((rec, index) => (
              <div
                key={index}
                className={`border-l-4 pl-4 ${getPriorityColor(rec.priority)}`}
                data-testid={`recommendation-${index}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{rec.title}</h4>
                  <Badge className={getImpactBadgeColor(rec.impact)}>
                    {rec.impact}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-hexaware-green font-medium">
                    Potential savings: {rec.savings}
                  </span>
                  <span className="text-gray-500">{rec.effort}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {performanceInsights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <div
                  key={index}
                  className={`border rounded-lg p-4 ${insight.bgColor}`}
                  data-testid={`insight-${index}`}
                >
                  <div className="flex items-center mb-2">
                    <Icon className={`h-5 w-5 ${insight.iconColor} mr-2`} />
                    <h4 className={`font-medium ${insight.textColor}`}>
                      {insight.title}
                    </h4>
                  </div>
                  <p className={`text-sm ${insight.textColor}`}>
                    {insight.description}
                  </p>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Additional Insights Section */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-hexaware-blue mb-2">
                12.5%
              </div>
              <div className="text-sm text-gray-600">
                Year-over-year reduction
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Above industry avg of 8.3%
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-hexaware-green mb-2">
                4.2
              </div>
              <div className="text-sm text-gray-600">
                tCO₂e per employee
              </div>
              <div className="text-xs text-gray-500 mt-1">
                18% below industry avg
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-hexaware-yellow mb-2">
                78%
              </div>
              <div className="text-sm text-gray-600">
                Target achievement
              </div>
              <div className="text-xs text-gray-500 mt-1">
                On track for 2024 goals
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
