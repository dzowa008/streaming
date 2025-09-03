import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import StreamCard from "../components/StreamCard";
import StreamSkeleton from "../components/StreamSkeleton";
import LoadingSpinner from "../components/LoadingSpinner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { 
  Search, 
  Filter, 
  TrendingUp,
  Gamepad2,
  Music,
  Mic,
  Sparkles,
  Users,
  Eye,
  Video
} from "lucide-react";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [totalViewers, setTotalViewers] = useState(0);

  const categories = [
    { name: "All", icon: TrendingUp, count: 156 },
    { name: "Gaming", icon: Gamepad2, count: 98 },
    { name: "Music", icon: Music, count: 34 },
    { name: "Talk Shows", icon: Mic, count: 24 }
  ];

  const mockStreams = [
    {
      id: "1",
      title: "🏆 Ranked Gameplay - Climbing to Diamond! Road to Pro League",
      streamer: "ProGamer_XYZ",
      category: "Gaming",
      viewers: 2547,
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=progamer",
      streamDuration: "3h 25m"
    },
    {
      id: "2", 
      title: "🎵 Chill Lo-Fi Beats - Study/Work Music Session with Chat Requests",
      streamer: "MusicMaster",
      category: "Music",
      viewers: 1823,
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=musicmaster",
      streamDuration: "5h 12m"
    },
    {
      id: "3",
      title: "⚡ Speedrun World Record Attempts - Any% Category Grind",
      streamer: "SpeedRunner_Pro",
      category: "Gaming", 
      viewers: 3102,
      thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=speedrunner",
      streamDuration: "1h 45m"
    },
    {
      id: "4",
      title: "🌙 Late Night Cozy Gaming & Community Chat Vibes",
      streamer: "NightGamer",
      category: "Gaming",
      viewers: 892,
      thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nightgamer",
      streamDuration: "2h 8m"
    },
    {
      id: "5",
      title: "🔧 Tech Talk - Latest Gaming Hardware Reviews & Q&A",
      streamer: "TechReviewer",
      category: "Talk Shows",
      viewers: 1456,
      thumbnail: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=225&fit=crop&crop=center",
      isLive: false,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=techreviewer",
      streamDuration: "0h 0m"
    },
    {
      id: "6",
      title: "🎮 Indie Game Showcase - Hidden Gems Discovery Stream",
      streamer: "IndieExplorer", 
      category: "Gaming",
      viewers: 743,
      thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=indieexplorer",
      streamDuration: "4h 33m"
    },
    {
      id: "7",
      title: "🎯 Competitive Tournament Practice - Team Scrims Live",
      streamer: "ESports_Legend",
      category: "Gaming",
      viewers: 4521,
      thumbnail: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=esports",
      streamDuration: "2h 55m"
    },
    {
      id: "8",
      title: "🎸 Live Guitar Performance - Rock Classics & Requests",
      streamer: "GuitarHero_Live",
      category: "Music",
      viewers: 967,
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=225&fit=crop&crop=center",
      isLive: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=guitar",
      streamDuration: "1h 22m"
    }
  ];

  const filteredStreams = mockStreams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.streamer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || stream.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate total viewers
  useEffect(() => {
    const liveStreams = mockStreams.filter(s => s.isLive);
    const total = liveStreams.reduce((sum, stream) => sum + stream.viewers, 0);
    setTotalViewers(total);
  }, []);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const liveStreamCount = filteredStreams.filter(s => s.isLive).length;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-gaming py-24 px-4 text-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-glow-pulse" />
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-accent/20 rounded-full blur-2xl animate-glow-pulse" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-bold text-primary-foreground mb-6 animate-slide-up">
              Welcome to <span className="bg-gradient-secondary bg-clip-text text-transparent animate-glow-pulse">StreamSpark</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 max-w-3xl mx-auto animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
              Discover amazing live streams, connect with gamers worldwide, and start your own streaming journey.
            </p>
            
            {/* Stats Banner */}
            <div className="flex flex-wrap justify-center items-center gap-6 mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center space-x-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Users className="h-5 w-5 text-accent" />
                <span className="text-primary-foreground font-medium">{totalViewers.toLocaleString()} watching now</span>
              </div>
              <div className="flex items-center space-x-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Eye className="h-5 w-5 text-secondary animate-pulse" />
                <span className="text-primary-foreground font-medium">{liveStreamCount} live streams</span>
              </div>
              <div className="flex items-center space-x-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Sparkles className="h-5 w-5 text-warning" />
                <span className="text-primary-foreground font-medium">Join 50K+ streamers</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <Link to="/studio">
                <Button variant="hero" size="xl" className="min-w-52 shadow-2xl hover:shadow-secondary-glow">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Start Streaming
                </Button>
              </Link>
              <Button variant="outline" size="xl" className="min-w-52 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 backdrop-blur-sm">
                <TrendingUp className="h-5 w-5 mr-2" />
                Browse Streams
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
            <div className="relative flex-1 max-w-lg group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Search streams, streamers, and games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card/50 backdrop-blur-sm border-border/50 focus:border-primary/50 focus:bg-card transition-all duration-300 text-base placeholder:text-muted-foreground/60"
              />
              {searchQuery && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 opacity-60 hover:opacity-100"
                  onClick={() => setSearchQuery("")}
                >
                  ✕
                </Button>
              )}
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="flex items-center space-x-2 h-12 border-border/50 hover:border-primary/50 transition-all duration-300">
                <Filter className="h-4 w-4" />
                <span>Advanced Filters</span>
              </Button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const isActive = selectedCategory === category.name;
              
              return (
                <Button
                  key={category.name}
                  variant={isActive ? "gaming" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center space-x-2 h-10 px-4 transition-all duration-300 ${
                    isActive 
                      ? 'shadow-glow border border-primary/30' 
                      : 'border border-transparent hover:border-primary/20 hover:bg-primary/5'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{category.name}</span>
                  <Badge 
                    variant="secondary" 
                    className={`ml-1 text-xs ${
                      isActive 
                        ? 'bg-primary-foreground/20 text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {category.count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Live Streams Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <h2 className="text-3xl font-bold text-foreground">Live Streams</h2>
              <Badge variant="destructive" className="animate-glow-pulse px-3 py-1">
                <div className="w-2 h-2 bg-destructive-foreground rounded-full mr-2 animate-pulse" />
                {liveStreamCount} Live Now
              </Badge>
              <div className="hidden md:flex items-center space-x-2 text-muted-foreground">
                <Eye className="h-4 w-4" />
                <span>{totalViewers.toLocaleString()} total viewers</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="hidden md:flex">
              View All
            </Button>
          </div>

          {/* Stream Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                  <StreamSkeleton />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredStreams.map((stream, index) => (
                <div 
                  key={stream.id} 
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <StreamCard {...stream} />
                </div>
              ))}
            </div>
          )}

          {!isLoading && filteredStreams.length === 0 && (
            <div className="text-center py-16 bg-gradient-dark rounded-xl border border-border/30">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">No streams found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search terms or browse different categories to discover amazing content.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Featured Section */}
        <div className="relative bg-gradient-dark rounded-2xl p-8 md:p-12 text-center overflow-hidden border border-border/30 shadow-gaming">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-glow-pulse" />
            <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }} />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Start Your Journey</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Start Streaming?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of streamers on StreamSpark. Share your gameplay, build your community, 
              and connect with viewers worldwide. No experience needed - we'll help you get started!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/studio">
                <Button variant="stream" size="lg" className="min-w-48 shadow-lg hover:shadow-xl">
                  <Video className="h-5 w-5 mr-2" />
                  Go to Studio
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="min-w-48 border-border/50 hover:border-primary/50">
                <Users className="h-5 w-5 mr-2" />
                Join Community
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border/30">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">50K+</div>
                <div className="text-sm text-muted-foreground">Active Streamers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">2M+</div>
                <div className="text-sm text-muted-foreground">Monthly Viewers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">Live Content</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;