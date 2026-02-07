import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees?: number;
  category: string;
  host: {
    name: string;
    avatar: string;
  };
  isRSVPd?: boolean;
}

export function EventCard({
  id,
  title,
  description,
  image,
  date,
  time,
  location,
  attendees,
  maxAttendees,
  category,
  host,
  isRSVPd = false,
}: EventCardProps) {
  const spotsLeft = maxAttendees ? maxAttendees - attendees : null;

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden card-hover">
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Date Badge */}
        <div className="absolute top-3 left-3 bg-white rounded-lg p-2 text-center shadow-lg">
          <p className="text-xs font-bold text-primary uppercase">
            {date.split(" ")[0]}
          </p>
          <p className="text-lg font-bold text-foreground leading-none">
            {date.split(" ")[1]}
          </p>
        </div>

        {/* Category */}
        <Badge className="absolute top-3 right-3 gradient-coral text-white border-none">
          {category}
        </Badge>

        {/* Title Overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-display font-bold text-lg text-white line-clamp-1">
            {title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-coral" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-teal" />
            <span className="text-muted-foreground">
              {attendees} attending
              {spotsLeft !== null && (
                <span className={cn("ml-1", spotsLeft < 10 && "text-coral font-medium")}>
                  • {spotsLeft} spots left
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Host & Action */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <Avatar className="w-8 h-8">
              <AvatarImage src={host.avatar} />
              <AvatarFallback className="gradient-primary text-white text-xs">
                {host.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">
              Hosted by <span className="text-foreground font-medium">{host.name}</span>
            </span>
          </div>
          <Button
            variant={isRSVPd ? "secondary" : "default"}
            size="sm"
            className={cn(
              "font-semibold",
              !isRSVPd && "gradient-primary text-white border-none"
            )}
          >
            {isRSVPd ? "Going ✓" : "RSVP"}
          </Button>
        </div>
      </div>
    </div>
  );
}
