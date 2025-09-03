import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Home, 
  Video, 
  User, 
  Settings,
  LogOut,
  Zap
} from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-gaming p-2 rounded-lg shadow-glow group-hover:shadow-secondary-glow transition-all duration-300">
              <Zap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-gaming bg-clip-text text-transparent">
                StreamSpark
              </h1>
              <p className="text-xs text-muted-foreground">Gaming Streams</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button 
                variant={isActive("/") ? "default" : "ghost"}
                size="sm"
                className="flex items-center space-x-2"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Button>
            </Link>

            <Link to="/studio">
              <Button 
                variant={isActive("/studio") ? "secondary" : "ghost"}
                size="sm"
                className="flex items-center space-x-2"
              >
                <Video className="h-4 w-4" />
                <span>Studio</span>
                <Badge variant="outline" className="ml-1 text-xs">
                  Live
                </Badge>
              </Button>
            </Link>

            <Link to="/login">
              <Button 
                variant="outline"
                size="sm"
                className="flex items-center space-x-2 hover:bg-gradient-primary hover:border-primary/50"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;