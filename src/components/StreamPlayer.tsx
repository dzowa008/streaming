import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Settings,
  Heart,
  Share2,
  Flag,
  Users,
  Eye
} from "lucide-react";

interface StreamPlayerProps {
  streamId: string;
  title: string;
  streamer: string;
  category: string;
  viewers: number;
  isLive: boolean;
  avatar?: string;
  thumbnail?: string;
}

const StreamPlayer = ({ 
  streamId, 
  title, 
  streamer, 
  category, 
  viewers, 
  isLive,
  avatar,
  thumbnail = "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop&crop=center"
}: StreamPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState([75]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="space-y-4">
      {/* Video Player */}
      <Card className="overflow-hidden bg-card">
        <div 
          ref={videoRef}
          className="relative aspect-video bg-background group cursor-pointer"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
          onClick={togglePlay}
        >
          {/* Video Placeholder */}
          <img 
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Live Indicator */}
          {isLive && (
            <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground animate-glow-pulse z-10">
              <div className="w-2 h-2 bg-destructive-foreground rounded-full mr-1 animate-pulse" />
              LIVE
            </Badge>
          )}

          {/* Viewer Count */}
          <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm text-foreground px-3 py-1 rounded-full flex items-center space-x-2 z-10">
            <Eye className="h-4 w-4 text-destructive" />
            <span className="font-medium">{viewers.toLocaleString()}</span>
          </div>

          {/* Play/Pause Overlay */}
          <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-all duration-300 flex items-center justify-center">
            <Button 
              size="lg"
              className={`${
                showControls ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-300 bg-background/80 hover:bg-background/90 text-foreground shadow-gaming`}
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
            >
              {isPlaying ? (
                <Pause className="h-8 w-8" />
              ) : (
                <Play className="h-8 w-8" fill="currentColor" />
              )}
            </Button>
          </div>

          {/* Video Controls */}
          <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-4 transition-opacity duration-300 ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost" 
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="text-foreground hover:bg-background/20"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="h-5 w-5" fill="currentColor" />
                  )}
                </Button>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    className="text-foreground hover:bg-background/20"
                  >
                    {isMuted ? (
                      <VolumeX className="h-5 w-5" />
                    ) : (
                      <Volume2 className="h-5 w-5" />
                    )}
                  </Button>
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="w-20"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:bg-background/20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Settings className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:bg-background/20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Maximize className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stream Info */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground mb-2">{title}</h1>
            <Badge variant="secondary" className="mb-4">{category}</Badge>
          </div>
        </div>

        {/* Streamer Info */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12 border-2 border-primary/20">
                <AvatarImage src={avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {streamer.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <h3 className="font-semibold text-foreground">{streamer}</h3>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>12.5K followers</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant={isFollowing ? "secondary" : "default"}
                onClick={toggleFollow}
                className={isFollowing ? "" : "bg-gradient-primary hover:bg-gradient-secondary"}
              >
                <Heart className={`h-4 w-4 mr-2 ${isFollowing ? "fill-current" : ""}`} />
                {isFollowing ? "Following" : "Follow"}
              </Button>
              
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
              
              <Button variant="ghost" size="icon">
                <Flag className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StreamPlayer;