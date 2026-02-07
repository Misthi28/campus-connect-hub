import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PostCardProps {
  id: string;
  author: {
    name: string;
    avatar: string;
    branch: string;
    year: string;
  };
  content: string;
  image?: string;
  tags: string[];
  likes: number;
  comments: number;
  timestamp: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export function PostCard({
  id,
  author,
  content,
  image,
  tags,
  likes,
  comments,
  timestamp,
  isLiked: initialLiked = false,
  isBookmarked: initialBookmarked = false,
}: PostCardProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <article className="bg-card rounded-2xl border border-border p-4 sm:p-5 card-hover animate-scale-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-11 h-11 border-2 border-primary/20">
            <AvatarImage src={author.avatar} />
            <AvatarFallback className="gradient-primary text-white font-semibold">
              {author.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="font-semibold text-foreground">{author.name}</h4>
            <p className="text-sm text-muted-foreground">
              {author.branch} • {author.year} • {timestamp}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <p className="text-foreground mb-4 leading-relaxed">{content}</p>

      {/* Image */}
      {image && (
        <div className="mb-4 rounded-xl overflow-hidden">
          <img
            src={image}
            alt="Post content"
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <Badge
              key={tag}
              variant="secondary"
              className={cn(
                "tag-chip cursor-pointer",
                index % 3 === 0 && "tag-primary",
                index % 3 === 1 && "tag-coral",
                index % 3 === 2 && "tag-teal"
              )}
            >
              #{tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={cn(
              "gap-2 hover:text-coral",
              liked && "text-coral"
            )}
          >
            <Heart
              className={cn(
                "w-5 h-5 transition-all",
                liked && "fill-current scale-110"
              )}
            />
            <span className="font-medium">{likeCount}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 hover:text-primary">
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">{comments}</span>
          </Button>
          <Button variant="ghost" size="sm" className="hover:text-teal">
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setBookmarked(!bookmarked)}
          className={cn(
            "hover:text-amber",
            bookmarked && "text-amber"
          )}
        >
          <Bookmark
            className={cn(
              "w-5 h-5 transition-all",
              bookmarked && "fill-current"
            )}
          />
        </Button>
      </div>
    </article>
  );
}
