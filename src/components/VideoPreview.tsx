import { useEffect, useRef, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Camera, 
  CameraOff, 
  Mic, 
  MicOff, 
  Monitor,
  Settings,
  Maximize,
  Volume2,
  VolumeX,
  Eye
} from "lucide-react";

interface VideoPreviewProps {
  stream: MediaStream | null;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isStreaming: boolean;
  onToggleVideo: () => void;
  onToggleAudio: () => void;
  viewerCount: number;
  streamDuration: string;
  onInitializePreview?: () => void;
}

const VideoPreview = ({ 
  stream, 
  isVideoEnabled, 
  isAudioEnabled, 
  isStreaming,
  onToggleVideo,
  onToggleAudio,
  viewerCount,
  streamDuration,
  onInitializePreview
}: VideoPreviewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      videoRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <Card className="overflow-hidden bg-card">
      <div 
        className="relative aspect-video bg-gradient-to-br from-muted/50 to-muted group cursor-pointer"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        {/* Video Element */}
        {stream && isVideoEnabled ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
            <div className="text-center">
              <CameraOff className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                {stream ? "Camera is disabled" : "No camera access"}
              </p>
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Enable camera to see your video preview
              </p>
              {!stream && onInitializePreview && (
                <Button 
                  onClick={onInitializePreview}
                  variant="outline"
                  className="mt-2"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Enable Camera
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Live Indicator */}
        {isStreaming && (
          <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground animate-glow-pulse z-10">
            <div className="w-2 h-2 bg-destructive-foreground rounded-full mr-1 animate-pulse" />
            LIVE
          </Badge>
        )}

        {/* Stream Info */}
        {isStreaming && (
          <div className="absolute top-4 right-4 space-y-2 z-10">
            <div className="bg-background/80 backdrop-blur-sm text-foreground px-3 py-1 rounded-full flex items-center space-x-2">
              <Eye className="h-4 w-4 text-destructive" />
              <span className="font-medium">{viewerCount}</span>
            </div>
            <div className="bg-background/80 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm">
              {streamDuration}
            </div>
          </div>
        )}

        {/* Control Overlay */}
        <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-4 transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleVideo}
                className={`text-foreground hover:bg-background/20 ${!isVideoEnabled ? 'text-destructive' : ''}`}
              >
                {isVideoEnabled ? (
                  <Camera className="h-5 w-5" />
                ) : (
                  <CameraOff className="h-5 w-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleAudio}
                className={`text-foreground hover:bg-background/20 ${!isAudioEnabled ? 'text-destructive' : ''}`}
              >
                {isAudioEnabled ? (
                  <Mic className="h-5 w-5" />
                ) : (
                  <MicOff className="h-5 w-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:bg-background/20"
              >
                <Monitor className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:bg-background/20"
              >
                <Settings className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFullscreen}
                className="text-foreground hover:bg-background/20"
              >
                <Maximize className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Audio Indicator */}
        {isAudioEnabled && stream && (
          <div className="absolute bottom-4 left-4 bg-success/20 backdrop-blur-sm text-success px-2 py-1 rounded-full flex items-center space-x-1 text-xs">
            <Volume2 className="h-3 w-3 animate-pulse" />
            <span>Audio Active</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default VideoPreview;