import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

const StreamSkeleton = () => {
  return (
    <Card className="overflow-hidden bg-card animate-pulse">
      {/* Thumbnail Skeleton */}
      <div className="relative aspect-video">
        <Skeleton className="w-full h-full bg-gradient-to-r from-muted via-muted/50 to-muted" />
        
        {/* Live Badge Skeleton */}
        <div className="absolute top-3 left-3">
          <Skeleton className="w-12 h-5 rounded-full" />
        </div>
        
        {/* Viewer Count Skeleton */}
        <div className="absolute bottom-3 right-3">
          <Skeleton className="w-16 h-6 rounded-full" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Streamer Info Skeleton */}
        <div className="flex items-start space-x-3">
          <Skeleton className="w-9 h-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-3/4 h-3" />
          </div>
        </div>

        {/* Category and Stats Skeleton */}
        <div className="flex items-center justify-between">
          <Skeleton className="w-16 h-5 rounded-full" />
          <div className="flex items-center space-x-3">
            <Skeleton className="w-12 h-4" />
            <Skeleton className="w-6 h-6 rounded" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StreamSkeleton;