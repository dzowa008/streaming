import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Layers, 
  Type, 
  Image, 
  Clock,
  Users,
  Heart,
  DollarSign,
  Eye,
  Palette
} from "lucide-react";

interface OverlayElement {
  id: string;
  type: 'webcam' | 'chat' | 'alerts' | 'recent-followers' | 'donation-goal' | 'viewer-count';
  enabled: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  opacity: number;
}

interface StreamOverlayProps {
  isStreaming: boolean;
}

const StreamOverlay = ({ isStreaming }: StreamOverlayProps) => {
  const [overlayElements, setOverlayElements] = useState<OverlayElement[]>([
    {
      id: 'webcam',
      type: 'webcam',
      enabled: true,
      position: { x: 80, y: 80 },
      size: { width: 20, height: 15 },
      opacity: 100
    },
    {
      id: 'chat',
      type: 'chat',
      enabled: true,
      position: { x: 5, y: 20 },
      size: { width: 25, height: 60 },
      opacity: 90
    },
    {
      id: 'viewer-count',
      type: 'viewer-count',
      enabled: true,
      position: { x: 5, y: 5 },
      size: { width: 15, height: 8 },
      opacity: 95
    }
  ]);

  const [selectedElement, setSelectedElement] = useState<string>('webcam');
  const [overlayTheme, setOverlayTheme] = useState('gaming');

  const toggleElement = (id: string) => {
    setOverlayElements(prev => 
      prev.map(el => 
        el.id === id ? { ...el, enabled: !el.enabled } : el
      )
    );
  };

  const updateElementProperty = (id: string, property: string, value: any) => {
    setOverlayElements(prev =>
      prev.map(el =>
        el.id === id ? { ...el, [property]: value } : el
      )
    );
  };

  const selectedElementData = overlayElements.find(el => el.id === selectedElement);

  const overlayTypes = [
    { id: 'webcam', name: 'Webcam', icon: Eye, description: 'Your camera feed' },
    { id: 'chat', name: 'Chat Box', icon: Users, description: 'Live chat messages' },
    { id: 'alerts', name: 'Alerts', icon: Heart, description: 'Follow/donation alerts' },
    { id: 'recent-followers', name: 'Recent Followers', icon: Users, description: 'Latest followers list' },
    { id: 'donation-goal', name: 'Donation Goal', icon: DollarSign, description: 'Fundraising progress' },
    { id: 'viewer-count', name: 'Viewer Count', icon: Eye, description: 'Live viewer counter' }
  ];

  return (
    <div className="space-y-6">
      {/* Overlay Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Layers className="h-5 w-5" />
            <span>Stream Overlay</span>
            <Badge variant={isStreaming ? "destructive" : "secondary"}>
              {isStreaming ? "Live" : "Preview"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video bg-gradient-to-br from-muted/30 to-muted/50 rounded-lg overflow-hidden border-2 border-dashed border-border/50">
            {/* Overlay Elements Preview */}
            {overlayElements.map((element) => {
              if (!element.enabled) return null;
              
              const IconComponent = overlayTypes.find(t => t.id === element.type)?.icon || Layers;
              
              return (
                <div
                  key={element.id}
                  className={`absolute border-2 rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-200 cursor-pointer hover:scale-105 ${
                    selectedElement === element.id 
                      ? 'border-primary bg-primary/20 text-primary' 
                      : 'border-border/50 bg-background/80 text-muted-foreground hover:border-primary/50'
                  }`}
                  style={{
                    left: `${element.position.x}%`,
                    top: `${element.position.y}%`,
                    width: `${element.size.width}%`,
                    height: `${element.size.height}%`,
                    opacity: element.opacity / 100
                  }}
                  onClick={() => setSelectedElement(element.id)}
                >
                  <div className="text-center">
                    <IconComponent className="h-4 w-4 mx-auto mb-1" />
                    <div className="capitalize">{element.type.replace('-', ' ')}</div>
                  </div>
                </div>
              );
            })}
            
            {overlayElements.filter(el => el.enabled).length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Layers className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No overlay elements enabled</p>
                  <p className="text-xs mt-1">Enable elements below to customize your overlay</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Overlay Elements */}
      <Card>
        <CardHeader>
          <CardTitle>Overlay Elements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {overlayTypes.map((type) => {
            const element = overlayElements.find(el => el.id === type.id);
            const IconComponent = type.icon;
            
            return (
              <div key={type.id} className="flex items-center justify-between p-3 border border-border/30 rounded-lg hover:border-border/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <IconComponent className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{type.name}</div>
                    <div className="text-xs text-muted-foreground">{type.description}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {element && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedElement(type.id)}
                      className={selectedElement === type.id ? 'bg-primary/10 text-primary' : ''}
                    >
                      Edit
                    </Button>
                  )}
                  <Switch
                    checked={element?.enabled || false}
                    onCheckedChange={() => toggleElement(type.id)}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Element Properties */}
      {selectedElementData && (
        <Card>
          <CardHeader>
            <CardTitle className="capitalize">
              {selectedElementData.type.replace('-', ' ')} Properties
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>X Position: {selectedElementData.position.x}%</Label>
                <Slider
                  value={[selectedElementData.position.x]}
                  onValueChange={([value]) => 
                    updateElementProperty(selectedElement, 'position', { 
                      ...selectedElementData.position, 
                      x: value 
                    })
                  }
                  max={100}
                  step={1}
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label>Y Position: {selectedElementData.position.y}%</Label>
                <Slider
                  value={[selectedElementData.position.y]}
                  onValueChange={([value]) => 
                    updateElementProperty(selectedElement, 'position', { 
                      ...selectedElementData.position, 
                      y: value 
                    })
                  }
                  max={100}
                  step={1}
                  className="mt-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Width: {selectedElementData.size.width}%</Label>
                <Slider
                  value={[selectedElementData.size.width]}
                  onValueChange={([value]) => 
                    updateElementProperty(selectedElement, 'size', { 
                      ...selectedElementData.size, 
                      width: value 
                    })
                  }
                  max={50}
                  min={10}
                  step={1}
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label>Height: {selectedElementData.size.height}%</Label>
                <Slider
                  value={[selectedElementData.size.height]}
                  onValueChange={([value]) => 
                    updateElementProperty(selectedElement, 'size', { 
                      ...selectedElementData.size, 
                      height: value 
                    })
                  }
                  max={50}
                  min={5}
                  step={1}
                  className="mt-2"
                />
              </div>
            </div>

            <div>
              <Label>Opacity: {selectedElementData.opacity}%</Label>
              <Slider
                value={[selectedElementData.opacity]}
                onValueChange={([value]) => 
                  updateElementProperty(selectedElement, 'opacity', value)
                }
                max={100}
                min={10}
                step={5}
                className="mt-2"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Overlay Theme */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Palette className="h-5 w-5" />
            <span>Overlay Theme</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={overlayTheme} onValueChange={setOverlayTheme}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gaming">Gaming Theme</SelectItem>
              <SelectItem value="minimal">Minimal Theme</SelectItem>
              <SelectItem value="neon">Neon Theme</SelectItem>
              <SelectItem value="retro">Retro Theme</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
    </div>
  );
};

export default StreamOverlay;