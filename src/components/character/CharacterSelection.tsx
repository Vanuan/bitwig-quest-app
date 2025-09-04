"use client";

import { ArrowLeft, X } from "lucide-react";
import type { UserProgress, CharacterId } from "@/lib/types";
import { characters, getFoundationQuests } from "@/lib/quest-data";
import { useFoundationProgress } from "@/src/stores/hooks";

interface CharacterSelectionProps {
  userProgress: UserProgress;
  onCharacterSelect: (characterId: CharacterId) => void;
  onClose: () => void;
  visible: boolean;
}

export function CharacterSelection({
  userProgress,
  onCharacterSelect,
  onClose,
  visible,
}: CharacterSelectionProps) {
  const foundationProgress = useFoundationProgress();

  const handleCharacterSelect = (characterId: CharacterId) => {
    onCharacterSelect(characterId);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-900 text-gray-100 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="bg-gray-800 border-b border-gray-700 px-6 py-4 rounded-t-2xl sticky top-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-700 rounded transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl font-bold">Choose Your Path</h1>
                <div className="text-sm text-gray-400">
                  Foundation Progress: {foundationProgress}% • Total XP:{" "}
                  {userProgress.totalXP}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="max-w-6xl mx-auto">
            {/* Introduction */}
            <div className="text-center mb-12">
              <div className="text-6xl mb-6">🌟</div>
              <h2 className="text-4xl font-bold mb-4">Choose Your Path</h2>
              <p className="text-xl text-gray-400 mb-6">
                You've mastered the fundamentals. Now specialize in your chosen
                discipline.
              </p>
              <p className="text-gray-500 max-w-2xl mx-auto">
                Each path offers unique quests, challenges, and expertise. You
                can always change paths later or pursue multiple specializations
                as you grow.
              </p>
            </div>

            {/* Character Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {Object.values(characters).map((character) => {
                const progress = userProgress.characterProgress[character.id];

                return (
                  <div
                    key={character.id}
                    className="group relative p-8 rounded-2xl border-2 border-gray-600 hover:border-gray-400 cursor-pointer transition-all bg-gray-800 hover:bg-gray-750"
                    style={{
                      boxShadow: `0 8px 32px ${character.color}15`,
                      borderColor: character.color + "30",
                    }}
                    onClick={() => handleCharacterSelect(character.id)}
                  >
                    {/* Character Icon */}
                    <div className="text-center mb-6">
                      <div className="text-7xl mb-4 group-hover:scale-110 transition-transform">
                        {character.emoji}
                      </div>
                      <div
                        className="text-2xl font-bold mb-2"
                        style={{ color: character.color }}
                      >
                        {character.name}
                      </div>
                      <div className="text-lg text-gray-300 mb-4">
                        {character.title}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="text-center mb-6">
                      <p className="text-gray-400 mb-4">
                        {character.description}
                      </p>
                      <div
                        className="text-sm italic text-gray-500 border-l-2 pl-4 mx-4"
                        style={{ borderColor: character.color }}
                      >
                        "{character.philosophy}"
                      </div>
                    </div>

                    {/* Signature Ability */}
                    <div className="text-center mb-6">
                      <div className="text-sm text-gray-400 mb-2">
                        Signature Ability
                      </div>
                      <span
                        className="px-4 py-2 rounded-full text-sm font-bold"
                        style={{
                          backgroundColor: character.color + "20",
                          color: character.color,
                          border: `1px solid ${character.color}40`,
                        }}
                      >
                        {character.signatureAbility}
                      </span>
                    </div>

                    {/* Progress Indicator */}
                    <div className="text-center">
                      <div className="text-xs text-gray-400 mb-2">
                        Current Progress
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-24 bg-gray-700 rounded-full h-2">
                          <div
                            className="h-2 rounded-full transition-all"
                            style={{
                              width: `${progress?.specializationScore || 0}%`,
                              backgroundColor: character.color,
                            }}
                          />
                        </div>
                        <div className="text-xs text-gray-400">
                          Level: {Math.round(progress?.coreSkillsLevel || 0)}
                        </div>
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"
                      style={{ backgroundColor: character.color }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="text-center mt-12">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-lg font-bold mb-4">Path Benefits</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400">
                  <div className="p-4 bg-gray-800 rounded-lg">
                    <div className="font-bold text-blue-400 mb-2">
                      Specialized Learning
                    </div>
                    <div>
                      Deep dive into your chosen discipline with expert-level
                      tutorials
                    </div>
                  </div>
                  <div className="p-4 bg-gray-800 rounded-lg">
                    <div className="font-bold text-green-400 mb-2">
                      Community Connection
                    </div>
                    <div>
                      Connect with others on the same path through shared
                      hashtags
                    </div>
                  </div>
                  <div className="p-4 bg-gray-800 rounded-lg">
                    <div className="font-bold text-purple-400 mb-2">
                      Multiclassing
                    </div>
                    <div>
                      Master one path, then explore others to become a hybrid
                      expert
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
