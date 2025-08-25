import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, BarChart3, Cloud, Building, Car, Lightbulb } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-hexaware-gray">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-hexaware-blue rounded-lg flex items-center justify-center">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">HexawareTrax</h1>
              <span className="text-sm text-gray-500">Sustainability Tracker</span>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-hexaware-blue hover:bg-blue-700"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-white to-hexaware-gray py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-hexaware-blue rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Leaf className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Track Your Organization's Carbon Footprint
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            HexawareTrax helps organizations measure, track, and visualize their sustainability metrics across devices, cloud infrastructure, facilities, and transportation.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => window.location.href = '/api/login'}
              className="bg-hexaware-blue hover:bg-blue-700 text-lg px-8 py-3"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => window.location.href = '/dashboard'}
              className="border-hexaware-blue text-hexaware-blue hover:bg-blue-50 text-lg px-8 py-3"
              data-testid="button-dashboard"
            >
              Enter Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Sustainability Tracking
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Monitor carbon emissions across all aspects of your organization with our integrated dashboard
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-hexaware-blue bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-hexaware-blue" />
                </div>
                <CardTitle className="text-gray-900">Dashboard Overview</CardTitle>
                <CardDescription>
                  Real-time KPIs showing total CO₂e emissions, monthly trends, and reduction targets vs actual performance.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-hexaware-green bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-hexaware-green" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                </div>
                <CardTitle className="text-gray-900">Device Tracking</CardTitle>
                <CardDescription>
                  Monitor carbon emissions from laptops, desktops, and mobile devices based on energy consumption and usage patterns.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-hexaware-yellow bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                  <Cloud className="h-6 w-6 text-hexaware-yellow" />
                </div>
                <CardTitle className="text-gray-900">Cloud & Servers</CardTitle>
                <CardDescription>
                  Track emissions from on-premises servers and cloud workloads with AWS, Azure, and GCP integration.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-hexaware-red bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                  <Building className="h-6 w-6 text-hexaware-red" />
                </div>
                <CardTitle className="text-gray-900">Buildings & Facilities</CardTitle>
                <CardDescription>
                  Monitor energy consumption from HVAC, lighting, and water usage converted to CO₂e emissions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Car className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-gray-900">Transportation</CardTitle>
                <CardDescription>
                  Track employee commuting, business travel, and fleet emissions with detailed vehicle type analysis.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-gray-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-gray-900">Sustainability Insights</CardTitle>
                <CardDescription>
                  Get actionable recommendations and benchmarking insights to reduce your carbon footprint effectively.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-hexaware-blue py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Sustainability Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join organizations worldwide in tracking and reducing their carbon footprint with HexawareTrax
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/api/login'}
            className="bg-white text-hexaware-blue hover:bg-gray-100 text-lg px-8 py-3"
            data-testid="button-start-tracking"
          >
            Start Tracking Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-hexaware-blue rounded-lg flex items-center justify-center">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">HexawareTrax</span>
          </div>
          <p className="text-gray-400">
            Professional sustainability tracking for modern organizations
          </p>
        </div>
      </footer>
    </div>
  );
}
