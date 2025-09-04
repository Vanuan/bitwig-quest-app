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
import { Textarea } from "@/src/components/ui/textarea";
import {
  Share2,
  Twitter,
  Instagram,
  Youtube,
  MessageSquare,
  Copy,
  Check,
} from "lucide-react";
import type { Quest, UserProgress, Character } from "@/lib/types";

interface SocialSharePanelProps {
  quest?: Quest;
  userProgress: UserProgress;
  characterPath?: Character;
  achievement?: string;
  onClose: () => void;
}

const CHARACTER_HASHTAGS = {
  "sound-designer": "#BitwigAlchemist #BitwigGrid #BitwigSynthesis",
  vocalist: "#BitwigBard #BitwigVocals #BitwigComping",
  dj: "#BitwigTrickster #BitwigClipLauncher #BitwigDJSet",
  producer: "#BitwigArchitect #BitwigArrangement #BitwigMixing",
};

const PLATFORM_CONFIGS = {
  twitter: {
    name: "Twitter/X",
    icon: Twitter,
    baseUrl: "https://twitter.com/intent/tweet?text=",
    maxLength: 280,
  },
  instagram: {
    name: "Instagram",
    icon: Instagram,
    baseUrl: "",
    maxLength: 2200,
  },
  reddit: {
    name: "Reddit",
    icon: MessageSquare,
    baseUrl: "https://reddit.com/r/BitwigLinux/submit?title=",
    maxLength: 300,
  },
  youtube: {
    name: "YouTube",
    icon: Youtube,
    baseUrl: "",
    maxLength: 5000,
  },
};

export function SocialSharePanel({
  quest,
  userProgress,
  characterPath,
  achievement,
  onClose,
}: SocialSharePanelProps) {
  const [selectedPlatform, setSelectedPlatform] =
    useState<keyof typeof PLATFORM_CONFIGS>("twitter");
  const [customMessage, setCustomMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const generateShareContent = (platform: keyof typeof PLATFORM_CONFIGS) => {
    const config = PLATFORM_CONFIGS[platform];
    let content = "";
    let hashtags = "#BitwigLinux #BitwigSkillTree #LinuxAudioProduction";

    if (achievement) {
      content = `🎉 Achievement Unlocked: ${achievement}! `;
    } else if (quest) {
      content = `✅ Just completed "${quest.name}" in my Bitwig journey! `;
    } else {
      content = `🎹 Making progress in my Bitwig Studio learning journey! `;
    }

    // Add character-specific hashtags
    if (
      characterPath &&
      CHARACTER_HASHTAGS[characterPath.id as keyof typeof CHARACTER_HASHTAGS]
    ) {
      hashtags +=
        " " +
        CHARACTER_HASHTAGS[characterPath.id as keyof typeof CHARACTER_HASHTAGS];
    }

    // Add progress info
    const completedQuests = Object.values(userProgress.quests).filter(
      (q) => q.status === "completed",
    ).length;
    content += `${completedQuests} quests completed • ${userProgress.totalXP} XP`;

    if (customMessage.trim()) {
      content += `\n\n${customMessage.trim()}`;
    }

    // Add hashtags
    const fullContent = `${content}\n\n${hashtags}`;

    // Truncate if needed
    if (fullContent.length > config.maxLength) {
      const availableSpace = config.maxLength - hashtags.length - 10;
      const truncatedContent = content.substring(0, availableSpace) + "...";
      return `${truncatedContent}\n\n${hashtags}`;
    }

    return fullContent;
  };

  const handleShare = (platform: keyof typeof PLATFORM_CONFIGS) => {
    const content = generateShareContent(platform);
    const config = PLATFORM_CONFIGS[platform];

    if (platform === "twitter") {
      window.open(`${config.baseUrl}${encodeURIComponent(content)}`, "_blank");
    } else if (platform === "reddit") {
      const title = achievement
        ? `Achievement: ${achievement}`
        : `Completed: ${quest?.name || "Bitwig Progress"}`;
      window.open(
        `${config.baseUrl}${encodeURIComponent(title)}&text=${encodeURIComponent(content)}`,
        "_blank",
      );
    } else {
      // For Instagram and YouTube, copy to clipboard
      navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const copyToClipboard = () => {
    const content = generateShareContent(selectedPlatform);
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Share2 className="h-5 w-5" />
          Share Your Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Platform Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Choose Platform</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(PLATFORM_CONFIGS).map(([key, config]) => {
              const Icon = config.icon;
              return (
                <Button
                  key={key}
                  variant={selectedPlatform === key ? "default" : "outline"}
                  onClick={() =>
                    setSelectedPlatform(key as keyof typeof PLATFORM_CONFIGS)
                  }
                  className="justify-start gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {config.name}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Custom Message */}
        <div className="space-y-2">
          <label className="text-sm font-medium">
            Add Personal Message (Optional)
          </label>
          <Textarea
            placeholder="Share your thoughts, challenges overcome, or what you learned..."
            value={customMessage}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setCustomMessage(e.target.value)
            }
            className="min-h-20"
          />
        </div>

        {/* Preview */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Preview</label>
          <div className="p-4 bg-muted rounded-lg text-sm whitespace-pre-wrap">
            {generateShareContent(selectedPlatform)}
          </div>
          <div className="text-xs text-muted-foreground">
            {generateShareContent(selectedPlatform).length} /{" "}
            {PLATFORM_CONFIGS[selectedPlatform].maxLength} characters
          </div>
        </div>

        {/* Suggested Hashtags */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Included Hashtags</label>
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary">#BitwigLinux</Badge>
            <Badge variant="secondary">#BitwigSkillTree</Badge>
            <Badge variant="secondary">#LinuxAudioProduction</Badge>
            {characterPath && (
              <>
                <Badge variant="outline">
                  #{characterPath.name.replace(" ", "")}
                </Badge>
                {CHARACTER_HASHTAGS[
                  characterPath.id as keyof typeof CHARACTER_HASHTAGS
                ]
                  ?.split(" ")
                  .slice(1)
                  .map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={() => handleShare(selectedPlatform)}
            className="flex-1"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share on {PLATFORM_CONFIGS[selectedPlatform].name}
          </Button>
          <Button variant="outline" onClick={copyToClipboard}>
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>

        {copied && (
          <div className="text-sm text-green-600 text-center">
            Content copied to clipboard!
          </div>
        )}
      </CardContent>
    </Card>
  );
}
