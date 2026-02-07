import { MessageCircle, UserPlus, Github, Linkedin, Globe } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  id: string;
  name: string;
  avatar: string;
  branch: string;
  year: string;
  bio: string;
  interests: string[];
  skills: string[];
  matchPercentage?: number;
  isConnected?: boolean;
}

export function ProfileCard({
  id,
  name,
  avatar,
  branch,
  year,
  bio,
  interests,
  skills,
  matchPercentage,
  isConnected = false,
}: ProfileCardProps) {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 card-hover">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <Avatar className="w-16 h-16 border-3 border-primary/20">
          <AvatarImage src={avatar} />
          <AvatarFallback className="gradient-primary text-white text-xl font-bold">
            {name.split(" ").map((n) => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-display font-bold text-lg text-foreground truncate">
              {name}
            </h3>
            {matchPercentage && (
              <Badge className="gradient-teal text-white border-none text-xs">
                {matchPercentage}% match
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {branch} • {year}
          </p>
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{bio}</p>

      {/* Interests */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-foreground mb-2">Interests</p>
        <div className="flex flex-wrap gap-1.5">
          {interests.slice(0, 4).map((interest, index) => (
            <Badge
              key={interest}
              variant="secondary"
              className={cn(
                "text-xs",
                index % 2 === 0 ? "tag-primary" : "tag-coral"
              )}
            >
              {interest}
            </Badge>
          ))}
          {interests.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{interests.length - 4}
            </Badge>
          )}
        </div>
      </div>

      {/* Skills */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-foreground mb-2">Skills</p>
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 3).map((skill, index) => (
            <Badge
              key={skill}
              variant="secondary"
              className={cn(
                "text-xs",
                index % 2 === 0 ? "tag-teal" : "tag-amber"
              )}
            >
              {skill}
            </Badge>
          ))}
          {skills.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{skills.length - 3}
            </Badge>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-border">
        <Button
          variant="default"
          size="sm"
          className={cn(
            "flex-1 font-semibold",
            isConnected
              ? "bg-secondary text-secondary-foreground"
              : "gradient-primary text-white border-none"
          )}
        >
          {isConnected ? (
            <>
              <MessageCircle className="w-4 h-4 mr-2" />
              Message
            </>
          ) : (
            <>
              <UserPlus className="w-4 h-4 mr-2" />
              Connect
            </>
          )}
        </Button>
        <Button variant="outline" size="icon">
          <Github className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Linkedin className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
