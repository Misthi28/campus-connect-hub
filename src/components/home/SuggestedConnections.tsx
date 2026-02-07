import { Sparkles, ChevronRight, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const suggestions = [
  {
    id: "1",
    name: "Alex Rivera",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
    branch: "Computer Science",
    year: "Senior",
    matchReason: "Interested in AI/ML",
    matchPercent: 92,
  },
  {
    id: "2",
    name: "Priya Sharma",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
    branch: "Data Science",
    year: "Junior",
    matchReason: "Looking for hackathon team",
    matchPercent: 87,
  },
  {
    id: "3",
    name: "Jordan Lee",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jordan",
    branch: "Design",
    year: "Sophomore",
    matchReason: "Shared communities",
    matchPercent: 78,
  },
];

export function SuggestedConnections() {
  return (
    <div className="bg-card rounded-2xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber" />
          <h3 className="font-display font-bold text-foreground">People You May Know</h3>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          View all
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="space-y-3">
        {suggestions.map((person) => (
          <div
            key={person.id}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors"
          >
            <Avatar className="w-12 h-12 border-2 border-primary/20">
              <AvatarImage src={person.avatar} />
              <AvatarFallback className="gradient-primary text-white">
                {person.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-sm text-foreground truncate">
                  {person.name}
                </h4>
                <Badge className="gradient-teal text-white border-none text-[10px] px-1.5">
                  {person.matchPercent}%
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {person.branch} • {person.year}
              </p>
              <p className="text-xs text-primary truncate">{person.matchReason}</p>
            </div>
            <Button size="icon" variant="outline" className="flex-shrink-0 hover:border-primary hover:text-primary">
              <UserPlus className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
