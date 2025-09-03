import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { 
  TrendingUp, 
  Users, 
  Eye, 
  Heart,
  MessageCircle,
  Clock,
  DollarSign,
  Award
} from "lucide-react";

interface StreamAnalyticsProps {
  isStreaming: boolean;
  streamDuration: string;
  currentViewers: number;
  peakViewers: number;
  totalMessages: number;
  likes: number;
  donations: number;
}

const StreamAnalytics = ({ 
  isStreaming, 
  streamDuration, 
  currentViewers, 
  peakViewers,
  totalMessages,
  likes,
  donations
}: StreamAnalyticsProps) => {
  const engagementRate = currentViewers > 0 ? Math.min((totalMessages / currentViewers) * 100, 100) : 0;
  const viewerRetention = peakViewers > 0 ? (currentViewers / peakViewers) * 100 : 0;

  const stats = [
    {
      title: "Current Viewers",
      value: currentViewers.toLocaleString(),
      icon: Eye,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Peak Viewers",
      value: peakViewers.toLocaleString(),
      icon: TrendingUp,
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      title: "Chat Messages",
      value: totalMessages.toLocaleString(),
      icon: MessageCircle,
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      title: "Likes",
      value: likes.toLocaleString(),
      icon: Heart,
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      title: "Stream Time",
      value: streamDuration,
      icon: Clock,
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      title: "Donations",
      value: `$${donations}`,
      icon: DollarSign,
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Stream Analytics</span>
            </div>
            {isStreaming && (
              <Badge variant="destructive" className="animate-glow-pulse">
                <div className="w-2 h-2 bg-destructive-foreground rounded-full mr-1 animate-pulse" />
                LIVE
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div 
                  key={stat.title}
                  className={`p-4 rounded-lg ${stat.bgColor} border border-border/30 hover:border-border/50 transition-all duration-300`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-background/50`}>
                      <IconComponent className={`h-4 w-4 ${stat.color}`} />
                    </div>
                    <div>
                      <div className={`text-lg font-bold ${stat.color}`}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stat.title}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Performance Metrics */}
          {isStreaming && (
            <div className="mt-6 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Engagement Rate</span>
                  <span className="text-primary font-medium">{engagementRate.toFixed(1)}%</span>
                </div>
                <Progress value={engagementRate} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Viewer Retention</span>
                  <span className="text-secondary font-medium">{viewerRetention.toFixed(1)}%</span>
                </div>
                <Progress value={viewerRetention} className="h-2" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      {isStreaming && (
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Users className="h-4 w-4 mr-2" />
              Raid Another Channel
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <MessageCircle className="h-4 w-4 mr-2" />
              Host Community Event
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <Award className="h-4 w-4 mr-2" />
              Start Giveaway
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StreamAnalytics;