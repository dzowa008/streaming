import { Link, useLocation } from "react-router-dom";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Eye, 
  Users, 
  Play,
  Heart,
  Clock
} from "lucide-react";
import { useState } from "react";

interface StreamCardProps {
  id: string;
  title: string;
  streamer: string;
  category: string;
  viewers: number;
  thumbnail: string;
  isLive: boolean;
  avatar?: string;
  streamDuration?: string;
}

const StreamCard = ({ 
  id, 
  title, 
  streamer, 
  category, 
  viewers, 
  thumbnail, 
  isLive,
  avatar,
  streamDuration = "2h 15m"
}: StreamCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [localViewers, setLocalViewers] = useState(viewers);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    // Simulate viewer count change
    setLocalViewers(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <Link to={`/stream/${id}`} className="block">
      <Card className="group overflow-hidden bg-card hover:bg-gradient-dark transition-all duration-500 hover:shadow-gaming hover:scale-[1.02] cursor-pointer border-border/50 hover:border-primary/30">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Live Badge */}
          {isLive && (
            <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground animate-glow-pulse shadow-lg">
              <div className="w-2 h-2 bg-destructive-foreground rounded-full mr-1.5 animate-pulse" />
              LIVE
            </Badge>
          )}

          {/* Stream Duration */}
          {isLive && (
            <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-md text-foreground px-2 py-1 rounded text-xs flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Clock className="h-3 w-3" />
              <span>{streamDuration}</span>
            </div>
          )}

          {/* Viewer Count */}
          <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-md text-foreground px-2.5 py-1.5 rounded-full text-sm flex items-center space-x-1.5 shadow-lg">
            <Eye className="h-3.5 w-3.5 text-destructive animate-pulse" />
            <span className="font-medium">{localViewers.toLocaleString()}</span>
          </div>

          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-all duration-500 flex items-center justify-center">
            <Button 
              size="icon" 
              className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-primary/90 hover:bg-primary shadow-glow hover:shadow-secondary-glow scale-75 group-hover:scale-100 backdrop-blur-sm"
            >
              <Play className="h-5 w-5" fill="currentColor" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Streamer Info */}
          <div className="flex items-start space-x-3">
            <Avatar className="w-9 h-9 border-2 border-primary/20 group-hover:border-primary/40 transition-colors duration-300 ring-2 ring-transparent group-hover:ring-primary/20">
              <AvatarImage src={avatar} />
              <AvatarFallback className="bg-gradient-primary text-primary-foreground text-xs font-medium">
                {streamer.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300 text-sm leading-5">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 group-hover:text-muted-foreground/80 transition-colors">
                {streamer}
              </p>
            </div>
          </div>

          {/* Category and Stats */}
          <div className="flex items-center justify-between">
            <Badge 
              variant="secondary" 
              className="text-xs bg-secondary/50 hover:bg-secondary/70 transition-colors duration-300 border border-secondary/20"
            >
              {category}
            </Badge>
            <div className="flex items-center space-x-3 text-muted-foreground text-sm">
              <div className="flex items-center space-x-1.5 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                <Users className="h-3.5 w-3.5" />
                <span>{Math.floor(localViewers * 0.8)}</span>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleLike}
                className={`h-7 w-7 transition-all duration-300 ${
                  isLiked 
                    ? 'text-secondary hover:text-secondary/80 scale-110' 
                    : 'hover:text-secondary hover:scale-110'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 transition-all duration-200 ${isLiked ? 'fill-current' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default StreamCard;