import { PostCard } from "./PostCard";
import { StoryBar } from "./StoryBar";

const posts = [
  {
    id: 1,
    author: {
      name: "Sarah Johnson",
      username: "sarah_j",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b76c?w=150&h=150&fit=crop&crop=face",
    },
    content: {
      text: "Perfect morning coffee to start the day ☕️ Nothing beats the aroma of freshly roasted beans!",
      image: "https://images.unsplash.com/photo-1747414396527-a2f60b2cb0dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaWZlc3R5bGUlMjBjb2ZmZWV8ZW58MXx8fHwxNzU4NTA4NzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    timestamp: "2h",
    likes: 127,
    comments: 24,
  },
  {
    id: 2,
    author: {
      name: "Mike Chen",
      username: "mike_photo",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    content: {
      text: "Exploring the city streets and finding beauty in unexpected places. The urban landscape never ceases to amaze me! 🏙️",
      image: "https://images.unsplash.com/photo-1672391460798-8fffd466b329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHklMjBzdHJlZXR8ZW58MXx8fHwxNzU4NTc4ODAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    timestamp: "4h",
    likes: 89,
    comments: 12,
  },
  {
    id: 3,
    author: {
      name: "Emma Rodriguez",
      username: "emma.dev",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    },
    content: {
      text: "Just shipped a new feature! There's nothing quite like the satisfaction of seeing your code come to life. Time to celebrate with some well-deserved rest 🎉",
    },
    timestamp: "6h",
    likes: 203,
    comments: 38,
  },
  {
    id: 4,
    author: {
      name: "Alex Turner",
      username: "alex_travels",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    },
    content: {
      text: "Witnessed the most incredible sunset today. Nature has a way of reminding us to pause and appreciate the simple moments 🌅",
      image: "https://images.unsplash.com/photo-1683183939243-e84dae684d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBzdW5zZXR8ZW58MXx8fHwxNzU4NTk0ODE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    timestamp: "8h",
    likes: 456,
    comments: 67,
  },
];

export function Feed() {
  return (
    <div className="flex-1 overflow-y-auto">
      <StoryBar />
      <div className="space-y-0 pb-20">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}