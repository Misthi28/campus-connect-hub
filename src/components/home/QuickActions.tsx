import {
  PenSquare,
  Users,
  Calendar,
  Heart,
  Search,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const actions = [
  {
    icon: PenSquare,
    label: "Create Post",
    gradient: "gradient-primary",
    description: "Share with your campus",
  },
  {
    icon: Users,
    label: "Find Team",
    gradient: "gradient-coral",
    description: "For projects & hackathons",
  },
  {
    icon: Calendar,
    label: "Host Event",
    gradient: "gradient-teal",
    description: "Meetups & activities",
  },
  {
    icon: Heart,
    label: "Connect",
    gradient: "bg-gradient-to-r from-pink-500 to-rose-500",
    description: "Meet new people",
  },
];

export function QuickActions() {
  return (
    <div className="bg-card rounded-2xl border border-border p-5">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary" />
        <h3 className="font-display font-bold text-foreground">Quick Actions</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant="outline"
            className="h-auto flex-col items-start p-4 hover:border-primary/50 group"
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-white transition-transform group-hover:scale-110",
                action.gradient
              )}
            >
              <action.icon className="w-5 h-5" />
            </div>
            <span className="font-semibold text-foreground">{action.label}</span>
            <span className="text-xs text-muted-foreground">
              {action.description}
            </span>
          </Button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="mt-4 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search communities, events, people..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>
    </div>
  );
}
