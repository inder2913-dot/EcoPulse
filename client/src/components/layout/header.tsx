import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Leaf, Search } from "lucide-react";

export default function Header() {
  const { user } = useAuth();

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const getInitials = (firstName?: string, lastName?: string) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "U";
  };

  return (
    <>
      {/* Hexaware Corporate Banner */}
      <div className="bg-hexaware-blue text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center space-x-6">
              <span className="font-bold text-white">HEXAWARE</span>
              <nav className="hidden md:flex space-x-6">
                <span className="text-blue-100 hover:text-white cursor-pointer">Services</span>
                <span className="text-blue-100 hover:text-white cursor-pointer">Platforms</span>
                <span className="text-blue-100 hover:text-white cursor-pointer">Industries</span>
                <span className="text-blue-100 hover:text-white cursor-pointer">Insights</span>
                <span className="text-blue-100 hover:text-white cursor-pointer">About</span>
                <span className="text-blue-100 hover:text-white cursor-pointer">Careers</span>
              </nav>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <span className="text-blue-100 hover:text-white cursor-pointer">Investors</span>
              <span className="text-blue-100 hover:text-white cursor-pointer">Contact</span>
              <Search className="h-4 w-4 text-blue-100 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-hexaware-blue rounded-lg flex items-center justify-center">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900" data-testid="text-app-title">
                Hexaware EcoPulse
              </h1>
            </div>
            <span className="text-sm text-gray-500">Sustainability Tracker</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-700" data-testid="text-organization">
              {(user as any)?.organizationId ? "ACME Corp" : "ACME Corp"}
            </div>
            
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={(user as any)?.profileImageUrl || ""} />
                <AvatarFallback className="bg-gray-300 text-gray-600 text-sm">
                  {getInitials((user as any)?.firstName, (user as any)?.lastName)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-gray-700" data-testid="text-user-name">
                {(user as any)?.firstName && (user as any)?.lastName 
                  ? `${(user as any).firstName} ${(user as any).lastName}`
                  : (user as any)?.email || "User"
                }
              </span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-gray-500 hover:text-gray-700"
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
