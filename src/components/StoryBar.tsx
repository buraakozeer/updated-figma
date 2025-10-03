import { Plus } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stories = [
  {
    id: 1,
    username: "Your Story",
    avatar: "https://images.unsplash.com/photo-1539605480396-a61f99da1041?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXQlMjBwZXJzb258ZW58MXx8fHwxNzU4NTk2OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    isOwn: true,
  },
  {
    id: 2,
    username: "sarah_j",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b76c?w=150&h=150&fit=crop&crop=face",
    hasStory: true,
  },
  {
    id: 3,
    username: "mike_photo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    hasStory: true,
  },
  {
    id: 4,
    username: "emma.dev",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    hasStory: true,
  },
  {
    id: 5,
    username: "alex_travels",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    hasStory: true,
  },
];

export function StoryBar() {
  return (
    <div className="bg-background border-b border-border px-4 py-3">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {stories.map((story) => (
          <button
            key={story.id}
            className="flex flex-col items-center gap-2 min-w-0 flex-shrink-0"
          >
            <div className="relative">
              <div className={`p-0.5 rounded-full ${
                story.hasStory && !story.isOwn
                  ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'
                  : ''
              }`}>
                <Avatar className="w-16 h-16 border-2 border-background">
                  <ImageWithFallback
                    src={story.avatar}
                    alt={story.username}
                    className="w-full h-full object-cover rounded-full"
                  />
                </Avatar>
              </div>
              {story.isOwn && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full border-2 border-background flex items-center justify-center">
                  <Plus className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
            </div>
            <span className="text-xs text-center max-w-[70px] truncate">
              {story.username}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}