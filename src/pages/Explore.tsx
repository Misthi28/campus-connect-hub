import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { CommunityCard } from "@/components/community/CommunityCard";
import { sampleCommunities } from "@/data/sampleData";
import { Search, Filter, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All", count: 48 },
  { id: "tech", label: "Tech & Dev", count: 12 },
  { id: "sports", label: "Sports", count: 8 },
  { id: "social", label: "Social", count: 15 },
  { id: "academic", label: "Academic", count: 10 },
  { id: "creative", label: "Creative", count: 6 },
  { id: "business", label: "Business", count: 5 },
];

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <MainLayout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-coral/10">
          <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
          <div className="relative px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">
                  48+ Active Communities
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Explore{" "}
                <span className="gradient-text">Communities</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Find your tribe. Join communities based on your interests, skills, and
                passions. Connect with like-minded students.
              </p>

              {/* Search Bar */}
              <div className="max-w-xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search communities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-soft transition-all"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <Filter className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                      activeCategory === category.id
                        ? "gradient-primary text-white shadow-glow"
                        : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    )}
                  >
                    {category.label}
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-xs",
                        activeCategory === category.id
                          ? "bg-white/20 text-white"
                          : "bg-muted"
                      )}
                    >
                      {category.count}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Communities Grid */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sampleCommunities.map((community, index) => (
                <div
                  key={community.id}
                  className="animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CommunityCard {...community} />
                </div>
              ))}
              {/* Duplicate for more content */}
              {sampleCommunities.map((community, index) => (
                <div
                  key={`${community.id}-2`}
                  className="animate-scale-in"
                  style={{ animationDelay: `${(index + 4) * 100}ms` }}
                >
                  <CommunityCard
                    {...community}
                    id={`${community.id}-2`}
                    isJoined={index === 0}
                  />
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Communities
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Explore;
