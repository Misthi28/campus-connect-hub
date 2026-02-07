import { Users, MessageSquare, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CommunityCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  members: number;
  posts: number;
  events: number;
  category: string;
  isJoined?: boolean;
  gradient?: string;
}

export function CommunityCard({
  id,
  name,
  description,
  image,
  members,
  posts,
  events,
  category,
  isJoined = false,
  gradient = "gradient-primary",
}: CommunityCardProps) {
  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden card-hover">
      {/* Cover Image */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Badge
          className={cn(
            "absolute top-3 left-3 text-xs font-medium text-white border-none",
            gradient
          )}
        >
          {category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-primary" />
            <span>{members.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-coral" />
            <span>{posts}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-teal" />
            <span>{events}</span>
          </div>
        </div>

        {/* Action */}
        <Button
          variant={isJoined ? "secondary" : "default"}
          className={cn(
            "w-full font-semibold",
            !isJoined && "gradient-primary hover:opacity-90 text-white border-none"
          )}
        >
          {isJoined ? "View Community" : "Join Community"}
        </Button>
      </div>
    </div>
  );
}
