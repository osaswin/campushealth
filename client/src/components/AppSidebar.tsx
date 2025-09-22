import { 
  Calendar, 
  FileText, 
  Heart, 
  Home, 
  MessageCircle, 
  Settings, 
  Users, 
  User,
  LogOut,
  Shield
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface AppSidebarProps {
  user: {
    firstName: string;
    lastName: string;
    healthId: string;
    role: "student" | "teacher" | "admin";
  };
  onLogout: () => void;
}

export default function AppSidebar({ user, onLogout }: AppSidebarProps) {
  const [location] = useLocation();

  // Navigation items based on user role
  const getNavigationItems = () => {
    const commonItems = [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: Home,
      },
      {
        title: "Health Records",
        url: "/records",
        icon: FileText,
      },
      {
        title: "Appointments",
        url: "/appointments", 
        icon: Calendar,
      },
      {
        title: "Health Counselor",
        url: "/chatbot",
        icon: MessageCircle,
      },
    ];

    if (user.role === "admin") {
      return [
        ...commonItems,
        {
          title: "User Management",
          url: "/admin/users",
          icon: Users,
        },
        {
          title: "Doctor Management", 
          url: "/admin/doctors",
          icon: User,
        },
        {
          title: "System Reports",
          url: "/admin/reports",
          icon: FileText,
        },
        {
          title: "Settings",
          url: "/admin/settings",
          icon: Settings,
        },
      ];
    }

    if (user.role === "teacher") {
      return [
        ...commonItems,
        {
          title: "Student Wellness",
          url: "/teacher/students",
          icon: Users,
        },
      ];
    }

    return commonItems;
  };

  const navigationItems = getNavigationItems();

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin": return <Shield className="h-4 w-4" />;
      case "teacher": return <User className="h-4 w-4" />;
      case "student": return <Heart className="h-4 w-4" />;
      default: return <User className="h-4 w-4" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "teacher": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "student": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center space-x-3 p-4">
          <div className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-primary" />
            <div>
              <h2 className="font-bold text-sidebar-foreground">Campus Health</h2>
              <p className="text-xs text-sidebar-foreground/60">Monitoring System</p>
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* User Info */}
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="flex items-center space-x-3 p-4 bg-sidebar-accent/50 rounded-md mx-4 mb-4">
              <Avatar className="h-10 w-10">
                <AvatarImage />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user.firstName[0]}{user.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-sidebar-foreground/60">{user.healthId}</p>
                <div className={`inline-flex items-center space-x-1 mt-1 px-2 py-0.5 rounded-full text-xs ${getRoleColor(user.role)}`}>
                  {getRoleIcon(user.role)}
                  <span className="capitalize">{user.role}</span>
                </div>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-active={location === item.url}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Health Status */}
        <SidebarGroup>
          <SidebarGroupLabel>Health Status</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="p-4 mx-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-md">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-800 dark:text-green-200">Healthy</span>
              </div>
              <p className="text-xs text-green-700 dark:text-green-300">
                No urgent health alerts
              </p>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="p-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}