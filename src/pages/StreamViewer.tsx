import { useParams } from "react-router-dom";
import Navigation from "../components/Navigation";
import StreamPlayer from "../components/StreamPlayer";
import ChatSidebar from "../components/ChatSidebar";

const StreamViewer = () => {
  const { id } = useParams<{ id: string }>();

  // Mock stream data - in real app, this would come from API
  const streamData = {
    streamId: id || "1",
    title: "Ranked Gameplay - Climbing to Diamond!",
    streamer: "ProGamer_XYZ", 
    category: "Gaming",
    viewers: 2547,
    isLive: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=progamer",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop&crop=center"
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Stream Content */}
          <div className="lg:col-span-3">
            <StreamPlayer {...streamData} />
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-1">
            <ChatSidebar streamId={streamData.streamId} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamViewer;