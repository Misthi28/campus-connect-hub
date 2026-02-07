import { MainLayout } from "@/components/layout/MainLayout";
import { PostCard } from "@/components/feed/PostCard";
import { QuickActions } from "@/components/home/QuickActions";
import { TrendingCommunities } from "@/components/home/TrendingCommunities";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { SuggestedConnections } from "@/components/home/SuggestedConnections";
import { samplePosts } from "@/data/sampleData";
import { Bell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  return (
    <MainLayout>
      <div className="min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="lg:hidden w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    Welcome back, Sarah! 👋
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    See what's happening on campus today
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center gradient-coral text-white text-[10px] border-2 border-background">
                    8
                  </Badge>
                </Button>
                <Avatar className="w-10 h-10 border-2 border-primary/20 hidden sm:flex">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=student" />
                  <AvatarFallback className="gradient-primary text-white">
                    SC
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sidebar - Desktop */}
              <aside className="hidden lg:block lg:col-span-3 space-y-6">
                <QuickActions />
                <TrendingCommunities />
              </aside>

              {/* Main Feed */}
              <div className="lg:col-span-6 space-y-4">
                {/* Create Post Card */}
                <div className="bg-card rounded-2xl border border-border p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-11 h-11 border-2 border-primary/20">
                      <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=student" />
                      <AvatarFallback className="gradient-primary text-white">
                        SC
                      </AvatarFallback>
                    </Avatar>
                    <button className="flex-1 text-left px-4 py-2.5 rounded-xl bg-secondary text-muted-foreground text-sm hover:bg-secondary/80 transition-colors">
                      Share something with your campus...
                    </button>
                    <Button variant="gradient" size="sm">
                      Post
                    </Button>
                  </div>
                </div>

                {/* Mobile Quick Actions */}
                <div className="lg:hidden">
                  <QuickActions />
                </div>

                {/* Feed */}
                <div className="space-y-4">
                  {samplePosts.map((post, index) => (
                    <div
                      key={post.id}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <PostCard {...post} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Sidebar - Desktop */}
              <aside className="hidden lg:block lg:col-span-3 space-y-6">
                <UpcomingEvents />
                <SuggestedConnections />
              </aside>

              {/* Mobile Bottom Content */}
              <div className="lg:hidden space-y-6">
                <TrendingCommunities />
                <UpcomingEvents />
                <SuggestedConnections />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
