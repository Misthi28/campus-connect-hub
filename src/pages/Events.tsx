import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { EventCard } from "@/components/events/EventCard";
import { sampleEvents } from "@/data/sampleData";
import {
  Calendar,
  Plus,
  Filter,
  Grid,
  List,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const eventFilters = [
  { id: "all", label: "All Events" },
  { id: "today", label: "Today" },
  { id: "week", label: "This Week" },
  { id: "month", label: "This Month" },
];

const eventCategories = [
  "All",
  "Workshop",
  "Sports",
  "Social",
  "Academic",
  "Business",
  "Arts",
];

const Events = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <MainLayout>
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-br from-coral/10 via-background to-amber/10">
          <div className="px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-xl gradient-coral flex items-center justify-center shadow-lg">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                        Campus Events
                      </h1>
                      <p className="text-muted-foreground">
                        Discover and join exciting events
                      </p>
                    </div>
                  </div>
                </div>
                <Button variant="coral" size="lg" className="gap-2">
                  <Plus className="w-5 h-5" />
                  Create Event
                </Button>
              </div>

              {/* Time Filters */}
              <div className="flex items-center gap-2 mt-6 overflow-x-auto scrollbar-hide">
                {eventFilters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                      activeFilter === filter.id
                        ? "bg-foreground text-background"
                        : "bg-card text-muted-foreground hover:text-foreground border border-border"
                    )}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                {eventCategories.map((category) => (
                  <Badge
                    key={category}
                    variant="secondary"
                    className={cn(
                      "cursor-pointer transition-all",
                      activeCategory === category
                        ? "gradient-primary text-white border-none"
                        : "hover:bg-secondary/80"
                    )}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(viewMode === "grid" && "bg-secondary")}
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(viewMode === "list" && "bg-secondary")}
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div
              className={cn(
                "gap-6",
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "flex flex-col"
              )}
            >
              {sampleEvents.map((event, index) => (
                <div
                  key={event.id}
                  className="animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <EventCard {...event} />
                </div>
              ))}
              {/* More events */}
              {sampleEvents.map((event, index) => (
                <div
                  key={`${event.id}-2`}
                  className="animate-scale-in"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <EventCard
                    {...event}
                    id={`${event.id}-2`}
                    isRSVPd={index === 0}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Events;
