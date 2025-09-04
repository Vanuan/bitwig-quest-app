"use client";

import { useState, useEffect } from "react";
import { Trophy, X, Share2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { Achievement } from "@/lib/types";

interface AchievementNotificationProps {
  achievement: Achievement | null;
  visible: boolean;
  onClose: () => void;
  onShare?: (achievementName: string) => void;
}

export function AchievementNotification({
  achievement,
  visible,
  onClose,
  onShare,
}: AchievementNotificationProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (visible && achievement) {
      setAnimate(true);
      const timer = setTimeout(() => {
        onClose();
      }, 6000); // Extended auto-close time to allow for sharing

      return () => clearTimeout(timer);
    }
  }, [visible, achievement, onClose]);

  if (!visible || !achievement) return null;

  const categoryColors = {
    foundation: "from-blue-500 to-cyan-500",
    character: "from-purple-500 to-pink-500",
    community: "from-green-500 to-emerald-500",
    special: "from-yellow-500 to-orange-500",
  };

  const categoryBg =
    categoryColors[achievement.category] || categoryColors.special;

  const handleShare = () => {
    if (onShare) {
      onShare(achievement.name);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <div
        className={`bg-gradient-to-r ${categoryBg} p-1 rounded-lg transform transition-all duration-500 ${
          animate ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="bg-gray-900 rounded-md p-4 min-w-80">
          <div className="flex items-start gap-3">
            <div className="text-3xl">{achievement.icon}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium text-yellow-400">
                  Achievement Unlocked!
                </span>
              </div>
              <div className="font-bold text-white mb-1">
                {achievement.name}
              </div>
              <div className="text-sm text-gray-300 mb-3">
                {achievement.description}
              </div>
              {onShare && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleShare}
                    className="text-xs bg-gray-800 border-gray-600 hover:bg-gray-700"
                  >
                    <Share2 className="w-3 h-3 mr-1" />
                    Share
                  </Button>
                </div>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
