import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, BarChart3, Cloud, Building, Car, Lightbulb } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-hexaware-gray">
      {/* Header */}
      <header className="modern-header backdrop-blur-xl bg-white/10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl glow floating">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-black gradient-text tracking-tight">HexawareTrax</h1>
              <span className="text-sm font-medium bg-gradient-to-r from-gray-600 to-blue-600 bg-clip-text text-transparent">Sustainability Tracker</span>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="modern-button text-white font-bold px-8 py-3 rounded-2xl"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative hero-gradient py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/5 via-transparent to-purple-600/5"></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-transparent via-blue-500/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl glow pulse-glow floating">
            <Leaf className="h-10 w-10 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-slate-900 via-blue-800 to-purple-900 bg-clip-text text-transparent mb-8 leading-tight tracking-tight">
            Track Your Organization's Carbon Footprint
          </h1>
          <p className="text-xl md:text-2xl font-medium text-gray-700/90 mb-12 max-w-4xl mx-auto leading-relaxed">
            HexawareTrax helps organizations measure, track, and visualize their sustainability metrics across devices, cloud infrastructure, facilities, and transportation.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => window.location.href = '/api/login'}
              className="modern-button text-white font-bold text-xl px-12 py-5 rounded-2xl text-shadow-sm"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => window.location.href = '/dashboard'}
              className="border-2 border-blue-400/40 text-blue-800 hover:bg-blue-50/70 text-xl px-12 py-5 font-bold rounded-2xl glass shadow-xl hover:shadow-2xl backdrop-blur-md transform hover:scale-105 transition-all duration-300"
              data-testid="button-dashboard"
            >
              Enter Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 via-blue-800 to-purple-900 bg-clip-text text-transparent mb-6 tracking-tight">
              Comprehensive Sustainability Tracking
            </h2>
            <p className="text-xl font-medium text-gray-700/90 max-w-3xl mx-auto">
              Monitor carbon emissions across all aspects of your organization with our integrated dashboard
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <Card className="modern-card hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">Dashboard Overview</CardTitle>
                <CardDescription>
                  Real-time KPIs showing total CO₂e emissions, monthly trends, and reduction targets vs actual performance.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="modern-card hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                </div>
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-green-700 bg-clip-text text-transparent">Device Tracking</CardTitle>
                <CardDescription>
                  Monitor carbon emissions from laptops, desktops, and mobile devices based on energy consumption and usage patterns.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="modern-card hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Cloud className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-yellow-600 bg-clip-text text-transparent">Cloud & Servers</CardTitle>
                <CardDescription>
                  Track emissions from on-premises servers and cloud workloads with AWS, Azure, and GCP integration.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="modern-card hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Building className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-red-600 bg-clip-text text-transparent">Buildings & Facilities</CardTitle>
                <CardDescription>
                  Monitor energy consumption from HVAC, lighting, and water usage converted to CO₂e emissions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="modern-card hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Car className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-purple-600 bg-clip-text text-transparent">Transportation</CardTitle>
                <CardDescription>
                  Track employee commuting, business travel, and fleet emissions with detailed vehicle type analysis.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="modern-card hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent">Sustainability Insights</CardTitle>
                <CardDescription>
                  Get actionable recommendations and benchmarking insights to reduce your carbon footprint effectively.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative bg-hexaware-blue py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-700/90"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Sustainability Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join organizations worldwide in tracking and reducing their carbon footprint with HexawareTrax
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/api/login'}
            className="bg-white/95 text-blue-800 hover:bg-white text-xl px-12 py-5 font-bold rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 backdrop-blur-sm border border-white/20"
            data-testid="button-start-tracking"
          >
            Start Tracking Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-hexaware-blue rounded-xl flex items-center justify-center shadow-lg">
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
