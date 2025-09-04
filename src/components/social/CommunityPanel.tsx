"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Input } from "@/src/components/ui/input";
import {
  Users,
  MessageSquare,
  Youtube,
  Instagram,
  ExternalLink,
  Search,
  TrendingUp,
} from "lucide-react";
import type { UserProgress, Character } from "@/lib/types";

interface CommunityPanelProps {
  userProgress: UserProgress;
  characterPath?: Character;
}

const COMMUNITY_LINKS = [
  {
    name: "r/BitwigLinux",
    platform: "Reddit",
    url: "https://reddit.com/r/BitwigLinux",
    icon: MessageSquare,
    description: "Main community hub for discussions and help",
  },
  {
    name: "Linux Audio Discord",
    platform: "Discord",
    url: "https://discord.gg/linuxaudio",
    icon: MessageSquare,
    description: "Real-time chat and voice support",
  },
  {
    name: "#BitwigLinux",
    platform: "Instagram",
    url: "https://instagram.com/explore/tags/bitwiglinux",
    icon: Instagram,
    description: "Visual progress sharing and inspiration",
  },
  {
    name: "Bitwig Tutorials",
    platform: "YouTube",
    url: "https://youtube.com/results?search_query=bitwig+linux+tutorial",
    icon: Youtube,
    description: "Video tutorials and walkthroughs",
  },
];

const TRENDING_HASHTAGS = [
  { tag: "#BitwigGrid", posts: 234, trend: "+12%" },
  { tag: "#LinuxAudioSetup", posts: 189, trend: "+8%" },
  { tag: "#BitwigVocals", posts: 156, trend: "+15%" },
  { tag: "#BitwigClipLauncher", posts: 143, trend: "+5%" },
  { tag: "#BitwigMixing", posts: 128, trend: "+22%" },
];

const FEATURED_CHALLENGES = [
  {
    title: "30-Day Bitwig Challenge",
    description: "Complete one quest per day for 30 days",
    participants: 1247,
    hashtag: "#Bitwig30Day",
  },
  {
    title: "Linux Audio Setup Showcase",
    description: "Share your Linux audio production setup",
    participants: 892,
    hashtag: "#LinuxAudioSetup",
  },
  {
    title: "Grid Patch Challenge",
    description: "Create and share unique Grid patches",
    participants: 634,
    hashtag: "#BitwigGridChallenge",
  },
];

export function CommunityPanel({
  userProgress,
  characterPath,
}: CommunityPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const getRecommendedHashtags = () => {
    const base = ["#BitwigLinux", "#BitwigSkillTree", "#LinuxAudioProduction"];

    if (characterPath) {
      switch (characterPath.id) {
        case "sound-designer":
          return [
            ...base,
            "#BitwigAlchemist",
            "#BitwigGrid",
            "#BitwigSynthesis",
          ];
        case "vocalist":
          return [...base, "#BitwigBard", "#BitwigVocals", "#BitwigComping"];
        case "dj":
          return [
            ...base,
            "#BitwigTrickster",
            "#BitwigClipLauncher",
            "#BitwigDJSet",
          ];
        case "producer":
          return [
            ...base,
            "#BitwigArchitect",
            "#BitwigArrangement",
            "#BitwigMixing",
          ];
      }
    }

    return base;
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery + " bitwig linux")}`;
      window.open(searchUrl, "_blank");
    }
  };

  return (
    <div className="space-y-6">
      {/* Community Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Find Community Content
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Search for tutorials, tips, or discussions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button onClick={handleSearch}>
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Community Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Join the Community
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {COMMUNITY_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <div
                  key={link.name}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{link.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {link.description}
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Trending Hashtags */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Trending Hashtags
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {TRENDING_HASHTAGS.map((item) => (
              <div key={item.tag} className="flex items-center justify-between">
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-accent"
                >
                  {item.tag}
                </Badge>
                <div className="text-sm text-muted-foreground">
                  {item.posts} posts{" "}
                  <span className="text-green-600">{item.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Your Recommended Hashtags */}
      <Card>
        <CardHeader>
          <CardTitle>Your Recommended Hashtags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {getRecommendedHashtags().map((hashtag) => (
              <Badge
                key={hashtag}
                variant="secondary"
                className="cursor-pointer hover:bg-accent"
              >
                {hashtag}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Based on your{" "}
            {characterPath ? `${characterPath.name} path` : "current progress"}
          </p>
        </CardContent>
      </Card>

      {/* Featured Challenges */}
      <Card>
        <CardHeader>
          <CardTitle>Community Challenges</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {FEATURED_CHALLENGES.map((challenge) => (
              <div key={challenge.title} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium">{challenge.title}</h4>
                  <Badge variant="outline">{challenge.hashtag}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {challenge.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  {challenge.participants.toLocaleString()} participants
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
