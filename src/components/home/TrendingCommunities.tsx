import { TrendingUp, ChevronRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const trendingCommunities = [
  {
    id: "1",
    name: "AI/ML Enthusiasts",
    members: 2847,
    avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=ai",
    growth: "+12%",
    category: "Tech",
  },
  {
    id: "2",
    name: "Campus Foodies",
    members: 3291,
    avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=food",
    growth: "+8%",
    category: "Social",
  },
  {
    id: "3",
    name: "Hackathon Heroes",
    members: 1856,
    avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=hack",
    growth: "+23%",
    category: "Tech",
  },
  {
    id: "4",
    name: "Adventure Seekers",
    members: 1234,
    avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=adventure",
    growth: "+15%",
    category: "Activities",
  },
];

export function TrendingCommunities() {
  return (
    <div className="bg-card rounded-2xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-coral" />
          <h3 className="font-display font-bold text-foreground">Trending</h3>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          View all
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="space-y-3">
        {trendingCommunities.map((community, index) => (
          <div
            key={community.id}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors cursor-pointer group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Avatar className="w-11 h-11 border-2 border-border group-hover:border-primary/30 transition-colors">
              <AvatarImage src={community.avatar} />
              <AvatarFallback className="gradient-primary text-white">
                {community.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                {community.name}
              </h4>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="w-3 h-3" />
                <span>{community.members.toLocaleString()} members</span>
              </div>
            </div>
            <Badge
              variant="secondary"
              className={cn(
                "text-xs font-semibold",
                parseInt(community.growth) > 15 ? "text-emerald" : "text-primary"
              )}
            >
              {community.growth}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
