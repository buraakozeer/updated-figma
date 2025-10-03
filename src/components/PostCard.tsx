import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card } from "./ui/card";
import { useState } from "react";

interface PostCardProps {
  author: {
    name: string;
    avatar: string;
    username: string;
  };
  content: {
    text: string;
    image?: string;
  };
  timestamp: string;
  likes: number;
  comments: number;
}

export function PostCard({ author, content, timestamp, likes, comments }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <Card className="bg-card border-border">
      {/* Post Header */}
      <div className="p-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <ImageWithFallback
                src={author.avatar}
                alt={author.name}
                className="w-full h-full object-cover rounded-full"
              />
            </Avatar>
            <div>
              <p className="font-medium">{author.name}</p>
              <p className="text-sm text-muted-foreground">@{author.username} · {timestamp}</p>
            </div>
          </div>
          <button className="p-2 hover:bg-accent rounded-full transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="leading-relaxed">{content.text}</p>
      </div>

      {/* Post Image */}
      {content.image && (
        <div className="px-4 pb-3">
          <div className="rounded-lg overflow-hidden">
            <ImageWithFallback
              src={content.image}
              alt="Post content"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      )}

      {/* Post Actions */}
      <div className="px-4 py-3 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={handleLike}
              className={`flex items-center gap-2 p-2 rounded-full transition-all ${
                isLiked 
                  ? 'text-red-500 bg-red-50 hover:bg-red-100' 
                  : 'text-muted-foreground hover:text-red-500 hover:bg-red-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm">{likeCount}</span>
            </button>
            
            <button className="flex items-center gap-2 p-2 rounded-full text-muted-foreground hover:text-blue-500 hover:bg-blue-50 transition-all">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">{comments}</span>
            </button>
            
            <button className="p-2 rounded-full text-muted-foreground hover:text-green-500 hover:bg-green-50 transition-all">
              <Share className="w-5 h-5" />
            </button>
          </div>
          
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className={`p-2 rounded-full transition-all ${
              isSaved 
                ? 'text-blue-500 bg-blue-50' 
                : 'text-muted-foreground hover:text-blue-500 hover:bg-blue-50'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </Card>
  );
}