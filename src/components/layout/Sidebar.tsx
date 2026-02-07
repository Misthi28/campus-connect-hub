import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  Compass,
  Calendar,
  MessageCircle,
  Heart,
  MapPin,
  Utensils,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { icon: Home, label: "Home", path: "/", badge: null },
  { icon: Compass, label: "Explore", path: "/explore", badge: null },
  { icon: Users, label: "Communities", path: "/communities", badge: "12" },
  { icon: Calendar, label: "Events", path: "/events", badge: "3" },
  { icon: MessageCircle, label: "Messages", path: "/messages", badge: "5" },
  { icon: Heart, label: "Connect", path: "/connect", badge: null },
  { icon: MapPin, label: "Flatmates", path: "/flatmates", badge: null },
  { icon: Utensils, label: "Food Reviews", path: "/food", badge: null },
];

const bottomNavItems = [
  { icon: Bell, label: "Notifications", path: "/notifications", badge: "8" },
  { icon: Settings, label: "Settings", path: "/settings", badge: null },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6 border-b border-sidebar-border">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="font-display font-bold text-lg text-sidebar-foreground">
              Campus
            </h1>
            <p className="text-xs text-sidebar-foreground/60">Community</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110",
                  isActive && "animate-bounce-subtle"
                )}
              />
              {!collapsed && (
                <span className="font-medium text-sm animate-fade-in">
                  {item.label}
                </span>
              )}
              {item.badge && !collapsed && (
                <Badge
                  variant="secondary"
                  className={cn(
                    "ml-auto text-xs",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-sidebar-primary/20 text-sidebar-primary"
                  )}
                >
                  {item.badge}
                </Badge>
              )}
              {item.badge && collapsed && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-coral animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-4 space-y-1 border-t border-sidebar-border">
        {bottomNavItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110" />
              {!collapsed && (
                <span className="font-medium text-sm">{item.label}</span>
              )}
              {item.badge && !collapsed && (
                <Badge
                  variant="secondary"
                  className="ml-auto text-xs bg-coral text-white"
                >
                  {item.badge}
                </Badge>
              )}
              {item.badge && collapsed && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-coral animate-pulse" />
              )}
            </Link>
          );
        })}

        {/* User Profile */}
        <div
          className={cn(
            "flex items-center gap-3 p-3 mt-4 rounded-xl bg-sidebar-accent/50",
            collapsed && "justify-center"
          )}
        >
          <Avatar className="w-10 h-10 border-2 border-sidebar-primary">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=student" />
            <AvatarFallback className="bg-sidebar-primary text-white">
              SC
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-sidebar-foreground truncate">
                Sarah Chen
              </p>
              <p className="text-xs text-sidebar-foreground/60 truncate">
                CS • Junior
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-sidebar border border-sidebar-border shadow-md hover:bg-sidebar-accent text-sidebar-foreground"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </Button>
    </aside>
  );
}
