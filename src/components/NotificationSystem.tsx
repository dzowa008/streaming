import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Bell, 
  X, 
  Heart,
  UserPlus,
  DollarSign,
  MessageCircle,
  Gift,
  Star
} from "lucide-react";

interface Notification {
  id: string;
  type: 'follow' | 'donation' | 'like' | 'message' | 'gift' | 'raid';
  username: string;
  message?: string;
  amount?: number;
  timestamp: Date;
  avatar?: string;
}

interface NotificationSystemProps {
  isStreaming: boolean;
  onNotificationAction?: (notification: Notification, action: string) => void;
}

const NotificationSystem = ({ isStreaming, onNotificationAction }: NotificationSystemProps) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock notifications for demo
  useEffect(() => {
    if (!isStreaming) return;

    const mockNotifications: Notification[] = [
      {
        id: "1",
        type: "follow",
        username: "GamerFan123",
        timestamp: new Date(),
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=fan123"
      },
      {
        id: "2", 
        type: "donation",
        username: "GenerousViewer",
        message: "Great stream! Keep it up!",
        amount: 5,
        timestamp: new Date(Date.now() - 30000),
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=generous"
      },
      {
        id: "3",
        type: "like",
        username: "StreamLover",
        timestamp: new Date(Date.now() - 60000),
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lover"
      }
    ];

    // Simulate real-time notifications
    const interval = setInterval(() => {
      const randomNotification = mockNotifications[Math.floor(Math.random() * mockNotifications.length)];
      const newNotification = {
        ...randomNotification,
        id: Date.now().toString(),
        timestamp: new Date()
      };
      
      setNotifications(prev => [newNotification, ...prev.slice(0, 9)]);
    }, 15000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'follow': return UserPlus;
      case 'donation': return DollarSign;
      case 'like': return Heart;
      case 'message': return MessageCircle;
      case 'gift': return Gift;
      case 'raid': return Star;
      default: return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'follow': return 'text-primary';
      case 'donation': return 'text-warning';
      case 'like': return 'text-secondary';
      case 'message': return 'text-accent';
      case 'gift': return 'text-success';
      case 'raid': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const formatNotificationText = (notification: Notification) => {
    switch (notification.type) {
      case 'follow':
        return `${notification.username} started following you!`;
      case 'donation':
        return `${notification.username} donated $${notification.amount}`;
      case 'like':
        return `${notification.username} liked your stream`;
      case 'message':
        return `${notification.username} sent a message`;
      case 'gift':
        return `${notification.username} sent you a gift!`;
      case 'raid':
        return `${notification.username} raided with 50 viewers!`;
      default:
        return `${notification.username} interacted with your stream`;
    }
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative"
      >
        <Bell className="h-5 w-5" />
        {notifications.length > 0 && (
          <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-destructive">
            {notifications.length > 9 ? '9+' : notifications.length}
          </Badge>
        )}
      </Button>

      {/* Notification Panel */}
      {showNotifications && (
        <Card className="absolute top-12 right-0 w-80 max-h-96 z-50 shadow-gaming border-border/50">
          <div className="p-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Notifications</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowNotifications(false)}
                className="h-6 w-6"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <ScrollArea className="max-h-80">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No notifications yet</p>
                <p className="text-xs mt-1">Start streaming to receive notifications!</p>
              </div>
            ) : (
              <div className="p-2">
                {notifications.map((notification) => {
                  const IconComponent = getNotificationIcon(notification.type);
                  const iconColor = getNotificationColor(notification.type);
                  
                  return (
                    <div 
                      key={notification.id}
                      className="flex items-start space-x-3 p-3 hover:bg-muted/30 rounded-lg group transition-colors"
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={notification.avatar} />
                        <AvatarFallback className="text-xs">
                          {notification.username.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <IconComponent className={`h-4 w-4 ${iconColor}`} />
                          <span className="text-sm font-medium text-foreground">
                            {formatNotificationText(notification)}
                          </span>
                        </div>
                        
                        {notification.message && (
                          <p className="text-xs text-muted-foreground italic">
                            "{notification.message}"
                          </p>
                        )}
                        
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.timestamp.toLocaleTimeString()}
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => dismissNotification(notification.id)}
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </ScrollArea>
        </Card>
      )}

      {/* Live Notification Toasts */}
      {isStreaming && notifications.slice(0, 1).map((notification) => {
        const IconComponent = getNotificationIcon(notification.type);
        const iconColor = getNotificationColor(notification.type);
        
        return (
          <div
            key={`toast-${notification.id}`}
            className="fixed top-20 right-4 z-50 animate-slide-up"
          >
            <Card className="p-4 bg-card/95 backdrop-blur-sm border-border/50 shadow-gaming max-w-sm">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={notification.avatar} />
                  <AvatarFallback>
                    {notification.username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <IconComponent className={`h-4 w-4 ${iconColor}`} />
                    <span className="text-sm font-medium">
                      {formatNotificationText(notification)}
                    </span>
                  </div>
                  {notification.message && (
                    <p className="text-xs text-muted-foreground mt-1 italic">
                      "{notification.message}"
                    </p>
                  )}
                </div>
              </div>
            </Card>
          </div>
        );
      })}
    </div>
  );
};

export default NotificationSystem;