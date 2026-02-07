import { Calendar, Clock, MapPin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const upcomingEvents = [
  {
    id: "1",
    title: "Web Dev Workshop",
    date: "Feb 10",
    time: "3:00 PM",
    location: "Tech Hall 201",
    category: "Workshop",
    color: "gradient-primary",
  },
  {
    id: "2",
    title: "Campus Futsal Match",
    date: "Feb 12",
    time: "5:30 PM",
    location: "Sports Complex",
    category: "Sports",
    color: "gradient-coral",
  },
  {
    id: "3",
    title: "Startup Pitch Night",
    date: "Feb 15",
    time: "6:00 PM",
    location: "Innovation Hub",
    category: "Business",
    color: "gradient-teal",
  },
];

export function UpcomingEvents() {
  return (
    <div className="bg-card rounded-2xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-foreground">Upcoming Events</h3>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          See all
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="space-y-3">
        {upcomingEvents.map((event, index) => (
          <div
            key={event.id}
            className="flex gap-3 p-3 rounded-xl hover:bg-secondary transition-colors cursor-pointer group"
          >
            {/* Date Badge */}
            <div
              className={cn(
                "w-14 h-14 rounded-xl flex flex-col items-center justify-center text-white flex-shrink-0",
                event.color
              )}
            >
              <span className="text-xs font-medium opacity-90">
                {event.date.split(" ")[0]}
              </span>
              <span className="text-lg font-bold leading-none">
                {event.date.split(" ")[1]}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">
                {event.title}
              </h4>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {event.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {event.location}
                </span>
              </div>
            </div>

            <Badge variant="secondary" className="self-start text-xs">
              {event.category}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
