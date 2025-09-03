import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import { 
  Settings, 
  Camera, 
  Mic, 
  Monitor,
  Wifi,
  Shield,
  Bell,
  Palette,
  Save
} from "lucide-react";

interface StreamSettingsProps {
  isStreaming: boolean;
  onSettingsChange: (settings: any) => void;
}

const StreamSettings = ({ isStreaming, onSettingsChange }: StreamSettingsProps) => {
  const [settings, setSettings] = useState({
    title: "Epic Gaming Session - Come Join!",
    description: "Join me for some amazing gameplay and good vibes!",
    category: "Gaming",
    tags: ["gaming", "live", "interactive"],
    quality: "1080p",
    bitrate: [3000],
    frameRate: "30",
    enableChat: true,
    enableDonations: true,
    enableNotifications: true,
    moderationLevel: "medium",
    streamDelay: [0],
    overlayTheme: "gaming"
  });

  const handleSettingChange = (key: string, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const qualityOptions = [
    { value: "720p", label: "720p (HD)" },
    { value: "1080p", label: "1080p (Full HD)" },
    { value: "1440p", label: "1440p (2K)" },
    { value: "2160p", label: "2160p (4K)" }
  ];

  const categories = [
    "Gaming", "Music", "Talk Shows", "Art", "Technology", "Sports", "Education", "Entertainment"
  ];

  return (
    <div className="space-y-6">
      {/* Stream Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Stream Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="stream-title">Stream Title</Label>
            <Input
              id="stream-title"
              value={settings.title}
              onChange={(e) => handleSettingChange("title", e.target.value)}
              placeholder="Enter an engaging stream title..."
              disabled={isStreaming}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="stream-description">Description</Label>
            <Textarea
              id="stream-description"
              value={settings.description}
              onChange={(e) => handleSettingChange("description", e.target.value)}
              placeholder="Tell viewers what to expect from your stream..."
              disabled={isStreaming}
              className="mt-1 min-h-20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category</Label>
              <Select 
                value={settings.category} 
                onValueChange={(value) => handleSettingChange("category", value)}
                disabled={isStreaming}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                value={settings.tags.join(", ")}
                onChange={(e) => handleSettingChange("tags", e.target.value.split(", "))}
                placeholder="gaming, live, fun"
                disabled={isStreaming}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Video & Audio Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="h-5 w-5" />
            <span>Video & Audio Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="quality">Video Quality</Label>
              <Select 
                value={settings.quality} 
                onValueChange={(value) => handleSettingChange("quality", value)}
                disabled={isStreaming}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {qualityOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="framerate">Frame Rate</Label>
              <Select 
                value={settings.frameRate} 
                onValueChange={(value) => handleSettingChange("frameRate", value)}
                disabled={isStreaming}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 FPS</SelectItem>
                  <SelectItem value="60">60 FPS</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Bitrate: {settings.bitrate[0]} kbps</Label>
            <Slider
              value={settings.bitrate}
              onValueChange={(value) => handleSettingChange("bitrate", value)}
              max={8000}
              min={1000}
              step={500}
              className="mt-2"
              disabled={isStreaming}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>1000 kbps</span>
              <span>8000 kbps</span>
            </div>
          </div>

          <div>
            <Label>Stream Delay: {settings.streamDelay[0]} seconds</Label>
            <Slider
              value={settings.streamDelay}
              onValueChange={(value) => handleSettingChange("streamDelay", value)}
              max={30}
              min={0}
              step={1}
              className="mt-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>No delay</span>
              <span>30 seconds</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stream Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Stream Features</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <div>
                <Label>Chat Enabled</Label>
                <p className="text-xs text-muted-foreground">Allow viewers to chat</p>
              </div>
            </div>
            <Switch
              checked={settings.enableChat}
              onCheckedChange={(checked) => handleSettingChange("enableChat", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Palette className="h-4 w-4 text-muted-foreground" />
              <div>
                <Label>Donations</Label>
                <p className="text-xs text-muted-foreground">Accept viewer donations</p>
              </div>
            </div>
            <Switch
              checked={settings.enableDonations}
              onCheckedChange={(checked) => handleSettingChange("enableDonations", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <div>
                <Label>Notifications</Label>
                <p className="text-xs text-muted-foreground">Get notified of new followers</p>
              </div>
            </div>
            <Switch
              checked={settings.enableNotifications}
              onCheckedChange={(checked) => handleSettingChange("enableNotifications", checked)}
            />
          </div>

          <div>
            <Label>Moderation Level</Label>
            <Select 
              value={settings.moderationLevel} 
              onValueChange={(value) => handleSettingChange("moderationLevel", value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Minimal filtering</SelectItem>
                <SelectItem value="medium">Medium - Balanced moderation</SelectItem>
                <SelectItem value="high">High - Strict filtering</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Save Settings */}
      <Button className="w-full" variant="gaming">
        <Save className="h-4 w-4 mr-2" />
        Save Settings
      </Button>
    </div>
  );
};

export default StreamSettings;