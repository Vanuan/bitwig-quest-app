"use client";

import { useState, useEffect } from "react";
import { Zap, X } from "lucide-react";

interface LevelUpNotificationProps {
  visible: boolean;
  level: number;
  xpGained: number;
  onClose: () => void;
}

export function LevelUpNotification({
  visible,
  level,
  xpGained,
  onClose,
}: LevelUpNotificationProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (visible) {
      setAnimate(true);
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // Auto-close after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div
        className={`relative bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 p-1 rounded-2xl transform transition-all duration-500 ${
          animate ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        <div className="bg-gray-900 rounded-xl p-8 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Animated elements */}
          <div className="relative mb-6">
            <div className="text-8xl mb-4 animate-bounce">🎉</div>
            <div className="absolute -top-2 -left-2 text-2xl animate-pulse">
              ✨
            </div>
            <div className="absolute -top-2 -right-2 text-2xl animate-pulse delay-100">
              ⭐
            </div>
            <div className="absolute -bottom-2 -left-2 text-2xl animate-pulse delay-200">
              🌟
            </div>
            <div className="absolute -bottom-2 -right-2 text-2xl animate-pulse delay-300">
              💫
            </div>
          </div>

          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
            LEVEL UP!
          </h2>

          <div className="text-3xl font-bold text-white mb-1">
            Level {level}!
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="w-6 h-6 text-yellow-400" />
            <span className="text-xl text-yellow-400 font-bold">
              +{xpGained} XP
            </span>
          </div>

          <div className="space-y-2 text-gray-300">
            <p className="text-lg">Congratulations!</p>
            <p>You've reached Level {level}</p>
            <p className="text-sm opacity-80">
              Keep learning to unlock new achievements!
            </p>
          </div>

          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg font-medium transition-all"
            >
              Continue Learning
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
