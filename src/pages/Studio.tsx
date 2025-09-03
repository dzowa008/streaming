import { useState, useRef, useEffect } from "react";
import Navigation from "../components/Navigation";
import ChatSidebar from "../components/ChatSidebar";
import VideoPreview from "../components/VideoPreview";
import StreamSettings from "../components/StreamSettings";
import StreamAnalytics from "../components/StreamAnalytics";
import NotificationSystem from "../components/NotificationSystem";
import StreamOverlay from "../components/StreamOverlay";
import { useMediaStream } from "../hooks/useMediaStream";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Alert, AlertDescription } from "../components/ui/alert";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Settings,
  Users,
  Play,
  Square,
  Share2,
  AlertTriangle,
  BarChart3,
  Layers,
  Bell
} from "lucide-react";

const Studio = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [viewerCount, setViewerCount] = useState(0);
  const [peakViewers, setPeakViewers] = useState(0);
  const [streamDuration, setStreamDuration] = useState("00:00:00");
  const [totalMessages, setTotalMessages] = useState(0);
  const [likes, setLikes] = useState(0);
  const [donations, setDonations] = useState(0);
  const [activeTab, setActiveTab] = useState("preview");
  
  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<NodeJS.Timeout>();

  const {
    stream,
    isVideoEnabled,
    isAudioEnabled,
    error: mediaError,
    isLoading: mediaLoading,
    startStream,
    stopStream,
    toggleVideo,
    toggleAudio,
    initializePreview
  } = useMediaStream();

  const toggleStream = async () => {
    if (!isStreaming) {
      try {
        await startStream(true, true);
        setIsStreaming(true);
        setViewerCount(1);
        startTimeRef.current = Date.now();
        
        // Start timer
        timerRef.current = setInterval(() => {
          const elapsed = Date.now() - startTimeRef.current;
          const hours = Math.floor(elapsed / 3600000).toString().padStart(2, '0');
          const minutes = Math.floor((elapsed % 3600000) / 60000).toString().padStart(2, '0');
          const seconds = Math.floor((elapsed % 60000) / 1000).toString().padStart(2, '0');
          setStreamDuration(`${hours}:${minutes}:${seconds}`);
        }, 1000);

        // Simulate viewer growth
        const viewerGrowth = setInterval(() => {
          setViewerCount(prev => {
            const newCount = prev + Math.floor(Math.random() * 3);
            setPeakViewers(current => Math.max(current, newCount));
            return newCount;
          });
          setTotalMessages(prev => prev + Math.floor(Math.random() * 5));
          setLikes(prev => prev + Math.floor(Math.random() * 2));
          if (Math.random() > 0.8) {
            setDonations(prev => prev + Math.floor(Math.random() * 10));
          }
        }, 5000);

        return () => clearInterval(viewerGrowth);
      } catch (error) {
        console.error('Failed to start stream:', error);
      }
    } else {
      stopStream();
      setIsStreaming(false);
      setViewerCount(0);
      setStreamDuration("00:00:00");
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  useEffect(() => {
    // Initialize camera preview when component mounts
    initializePreview();
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [initializePreview]);

  const handleSettingsChange = (newSettings: any) => {
    // Handle settings updates
    console.log('Settings updated:', newSettings);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-6">
        {/* Studio Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Streamer Studio</h1>
              <p className="text-muted-foreground">Manage your live stream and connect with your audience</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <NotificationSystem isStreaming={isStreaming} />
              
              {isStreaming && (
                <div className="flex items-center space-x-4 text-sm">
                  <Badge variant="destructive" className="animate-glow-pulse">
                    <div className="w-2 h-2 bg-destructive-foreground rounded-full mr-1 animate-pulse" />
                    LIVE
                  </Badge>
                  <div className="flex items-center space-x-1 text-success font-medium">
                    <span>{streamDuration}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-primary font-medium">
                    <Users className="h-4 w-4" />
                    <span>{viewerCount}</span>
                  </div>
                </div>
              )}
              
              <Button
                variant={isStreaming ? "destructive" : "gaming"}
                onClick={toggleStream}
                size="lg"
                className="min-w-32 shadow-lg"
                disabled={mediaLoading}
              >
                {isStreaming ? (
                  <>
                    <Square className="h-5 w-5 mr-2" />
                    Stop Stream
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" fill="currentColor" />
                    {mediaLoading ? "Starting..." : "Go Live"}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Media Error Alert */}
          {mediaError && (
            <Alert className="mt-4 border-destructive/50 bg-destructive/10">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Camera/Microphone Error:</strong> {mediaError}
                <br />
                <span className="text-xs">Please check your browser permissions and try again.</span>
              </AlertDescription>
            </Alert>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Main Studio Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
                <TabsTrigger value="preview" className="flex items-center space-x-2">
                  <Video className="h-4 w-4" />
                  <span className="hidden sm:inline">Preview</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span className="hidden sm:inline">Settings</span>
                </TabsTrigger>
                <TabsTrigger value="analytics" className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Analytics</span>
                </TabsTrigger>
                <TabsTrigger value="overlay" className="flex items-center space-x-2">
                  <Layers className="h-4 w-4" />
                  <span className="hidden sm:inline">Overlay</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="preview" className="mt-6">
                <VideoPreview
                  stream={stream}
                  isVideoEnabled={isVideoEnabled}
                  isAudioEnabled={isAudioEnabled}
                  isStreaming={isStreaming}
                  onToggleVideo={toggleVideo}
                  onToggleAudio={toggleAudio}
                  viewerCount={viewerCount}
                  streamDuration={streamDuration}
                  onInitializePreview={initializePreview}
                />
              </TabsContent>

              <TabsContent value="settings" className="mt-6">
                <StreamSettings 
                  isStreaming={isStreaming}
                  onSettingsChange={handleSettingsChange}
                />
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <StreamAnalytics
                  isStreaming={isStreaming}
                  streamDuration={streamDuration}
                  currentViewers={viewerCount}
                  peakViewers={peakViewers}
                  totalMessages={totalMessages}
                  likes={likes}
                  donations={donations}
                />
              </TabsContent>

              <TabsContent value="overlay" className="mt-6">
                <StreamOverlay isStreaming={isStreaming} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-1">
            <ChatSidebar streamId="studio" isStreamer={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Studio;