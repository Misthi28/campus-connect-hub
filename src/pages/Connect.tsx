import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { sampleProfiles } from "@/data/sampleData";
import {
  Heart,
  Sparkles,
  Filter,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "tech", label: "Tech Enthusiasts" },
  { id: "sports", label: "Sports Lovers" },
  { id: "creative", label: "Creatives" },
  { id: "business", label: "Entrepreneurs" },
];

const Connect = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <MainLayout>
      <div className="min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-br from-teal/10 via-background to-primary/10">
          <div className="px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center shadow-lg">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                        Discover People
                      </h1>
                      <p className="text-muted-foreground">
                        Connect with students who share your interests
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon">
                    <Filter className="w-5 h-5" />
                  </Button>
                  <Button variant="teal" size="lg" className="gap-2">
                    <RefreshCw className="w-5 h-5" />
                    Refresh
                  </Button>
                </div>
              </div>

              {/* AI Match Banner */}
              <div className="mt-6 p-4 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber to-coral flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">
                      Smart Matching Active
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      We analyze your interests, skills, and activity to suggest
                      the best connections
                    </p>
                  </div>
                  <Badge className="gradient-primary text-white border-none">
                    AI Powered
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                      activeFilter === filter.id
                        ? "gradient-teal text-white shadow-md"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Profiles Grid */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sampleProfiles.map((profile, index) => (
                <div
                  key={profile.id}
                  className="animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProfileCard {...profile} />
                </div>
              ))}
              {/* More profiles */}
              {sampleProfiles.map((profile, index) => (
                <div
                  key={`${profile.id}-2`}
                  className="animate-scale-in"
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <ProfileCard
                    {...profile}
                    id={`${profile.id}-2`}
                    isConnected={index === 0}
                    matchPercentage={Math.floor(Math.random() * 20) + 70}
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

export default Connect;
