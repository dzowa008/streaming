import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Send, 
  Smile, 
  Settings,
  Users,
  Crown,
  Shield
} from "lucide-react";

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  isStreamer?: boolean;
  isModerator?: boolean;
  avatar?: string;
}

interface ChatSidebarProps {
  streamId: string;
  isStreamer?: boolean;
}

const ChatSidebar = ({ streamId, isStreamer = false }: ChatSidebarProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      username: "GamerPro2024",
      message: "Amazing gameplay! 🔥",
      timestamp: new Date(Date.now() - 60000),
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=gamer1"
    },
    {
      id: "2",
      username: "StreamFan",
      message: "First time watching, loving it!",
      timestamp: new Date(Date.now() - 45000),
      isModerator: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=fan1"
    },
    {
      id: "3",
      username: "ElitePlayer",
      message: "That combo was insane! How did you pull that off?",
      timestamp: new Date(Date.now() - 30000),
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=elite1"
    },
    {
      id: "4",
      username: "NewFollower",
      message: "Just followed! Can't wait for more streams 🎮",
      timestamp: new Date(Date.now() - 15000),
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=newfollower"
    },
    {
      id: "5",
      username: "ChatModerator",
      message: "Welcome everyone! Remember to follow the chat rules 📋",
      timestamp: new Date(Date.now() - 10000),
      isModerator: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=moderator"
    }
  ]);
  
  const [newMessage, setNewMessage] = useState("");
  const [viewerCount, setViewerCount] = useState(1247);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Simulate real-time messages when streaming
  useEffect(() => {
    if (streamId === "studio") {
      const interval = setInterval(() => {
        const randomMessages = [
          "This is so cool! 😍",
          "How long have you been streaming?",
          "Love the setup! 💜",
          "Can you play my favorite song?",
          "First time here, amazing content!",
          "That was epic! 🔥",
          "When's the next stream?",
          "You're so good at this game!"
        ];
        
        const randomUsernames = [
          "ViewerFan", "GameLover", "StreamWatcher", "ChatUser", "LiveViewer"
        ];
        
        if (Math.random() > 0.7) {
          const newMessage: ChatMessage = {
            id: Date.now().toString(),
            username: randomUsernames[Math.floor(Math.random() * randomUsernames.length)],
            message: randomMessages[Math.floor(Math.random() * randomMessages.length)],
            timestamp: new Date(),
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`
          };
          
          setMessages(prev => [...prev, newMessage].slice(-50)); // Keep last 50 messages
        }
      }, 8000);
      
      return () => clearInterval(interval);
    }
  }, [streamId]);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    setIsTyping(true);
    
    const message: ChatMessage = {
      id: Date.now().toString(),
      username: isStreamer ? "StreamerName" : "You",
      message: newMessage,
      timestamp: new Date(),
      isStreamer: isStreamer
    };
    
    setTimeout(() => {
      setMessages(prev => [...prev, message]);
      setIsTyping(false);
    }, 500);
    
    setNewMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <Card className="flex flex-col h-[700px] bg-card/95 backdrop-blur-sm border-border/50 shadow-gaming">
      {/* Chat Header */}
      <div className="p-4 border-b border-border/50 bg-gradient-dark">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-foreground">Stream Chat</h3>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Users className="h-3 w-3" />
              <span>{viewerCount.toLocaleString()}</span>
            </Badge>
          </div>
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Smile className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex items-start space-x-3 group animate-slide-up">
              <Avatar className="w-6 h-6 mt-1">
                <AvatarImage src={message.avatar} />
                <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                  {message.username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className={`font-medium text-sm ${
                    message.isStreamer ? 'text-secondary' : 
                    message.isModerator ? 'text-accent' : 'text-foreground'
                  }`}>
                    {message.username}
                  </span>
                  
                  {message.isStreamer && (
                    <Crown className="h-3 w-3 text-secondary" />
                  )}
                  
                  {message.isModerator && (
                    <Shield className="h-3 w-3 text-accent" />
                  )}
                  
                  <span className="text-xs text-muted-foreground">
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
                
                <p className="text-sm text-foreground mt-1 break-words">
                  {message.message}
                </p>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center space-x-2 text-muted-foreground text-sm animate-pulse">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
              <span>Someone is typing...</span>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t border-border/50 bg-gradient-dark">
        {/* Quick Reactions */}
        <div className="flex items-center space-x-2 mb-3">
          {['❤️', '🔥', '😂', '👏', '🎉', '💯'].map((emoji) => (
            <Button
              key={emoji}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-primary/20 hover:scale-110 transition-all duration-200"
              onClick={() => {
                const reactionMessage: ChatMessage = {
                  id: Date.now().toString(),
                  username: isStreamer ? "StreamerName" : "You",
                  message: emoji,
                  timestamp: new Date(),
                  isStreamer: isStreamer
                };
                setMessages(prev => [...prev, reactionMessage]);
              }}
            >
              {emoji}
            </Button>
          ))}
        </div>
        
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-input border-border/50 focus:border-primary/50"
          />
          <Button 
            onClick={sendMessage}
            size="icon"
            className="bg-gradient-primary hover:bg-gradient-secondary shadow-glow"
            disabled={!newMessage.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ChatSidebar;