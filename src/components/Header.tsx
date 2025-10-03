import { Search, Bell, MessageCircle } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1539605480396-a61f99da1041?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcG9ydHJhaXQlMjBwZXJzb258ZW58MXx8fHwxNzU4NTk2OTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
            />
          </Avatar>
          <h1 className="font-semibold">Feed</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-accent rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-accent rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full flex items-center justify-center">
              <span className="text-white text-xs">3</span>
            </div>
          </button>
          <button className="p-2 hover:bg-accent rounded-full transition-colors">
            <MessageCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}