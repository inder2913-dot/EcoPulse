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
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white text-sm shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center space-x-6">
              <span className="font-black text-white tracking-wider text-glow">HEXAWARE</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Search className="h-4 w-4 text-blue-100 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      <header className="modern-header sticky top-0 z-40 backdrop-blur-md bg-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl glow floating">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-black gradient-text tracking-tight" data-testid="text-app-title">
                Hexaware EcoPulse
              </h1>
            </div>
            <span className="text-sm font-medium bg-gradient-to-r from-gray-600 to-blue-600 bg-clip-text text-transparent">Sustainability Tracker</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent px-4 py-2 bg-gradient-to-r from-blue-50/80 to-purple-50/80 rounded-full border border-blue-200/30 shadow-lg backdrop-blur-sm" data-testid="text-organization">
              {(user as any)?.organizationId ? "ACME Corp" : "ACME Corp"}
            </div>
            
            <div className="flex items-center space-x-2">
              <Avatar className="h-10 w-10 ring-2 ring-blue-300/50 shadow-xl glow">
                <AvatarImage src={(user as any)?.profileImageUrl || ""} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-medium">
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
