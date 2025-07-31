import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Bell, LogOut } from "lucide-react";
import { UserWithProfile } from "@shared/schema";

interface NavigationProps {
  userType: "patient" | "doctor";
  user: UserWithProfile;
}

export default function Navigation({ userType, user }: NavigationProps) {
  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-medical-blue rounded-lg flex items-center justify-center">
              <Heart className="text-white text-lg" />
            </div>
            <span className="text-xl font-semibold text-neutral-800">MediConnect</span>
            <span className="text-sm text-neutral-500">
              | {userType === "patient" ? "Patient Portal" : "Doctor Portal"}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center p-0">
                {userType === "patient" ? "2" : "5"}
              </Badge>
            </Button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-medical-blue rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user.firstName?.[0] || user.lastName?.[0] || "U"}
                </span>
              </div>
              <span className="text-sm font-medium text-neutral-700">
                {userType === "doctor" ? "Dr. " : ""}{user.firstName || user.lastName || "User"}
              </span>
            </div>
            
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-neutral-600 hover:text-red-500">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
