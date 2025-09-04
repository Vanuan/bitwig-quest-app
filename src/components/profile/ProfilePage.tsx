"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Trophy, Star, Clock, Target, Zap, Award } from "lucide-react";
import { PageLayout } from "../layout";
import { characters } from "@/lib/quest-data";
import { useUserProgress, useUIActions } from "@/src/stores/hooks";

export const ProfilePage = () => {
  const router = useRouter();
  const userProgress = useUserProgress();
  const { openCharacterSelectionModal } = useUIActions();

  const getLevel = () => Math.floor(userProgress.totalXP / 1000) + 1;
  const getXpForNextLevel = () => getLevel() * 1000;
  const getCurrentLevelXp = () => userProgress.totalXP % 1000;

  const completedQuests = Object.values(userProgress.quests).filter(
    (quest) => quest.status === "completed",
  ).length;

  const totalAchievements = userProgress.achievements?.length || 0;

  return (
    <PageLayout>
      {/* Character Profile Section */}
      <div className="mb-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Character Profile
          </h2>

          {userProgress.selectedCharacter ? (
            <div className="flex items-center justify-center mb-6">
              <div
                className="flex flex-col items-center gap-4 p-6 rounded-lg"
                style={{
                  backgroundColor: `${characters[userProgress.selectedCharacter].color}20`,
                  border: `2px solid ${characters[userProgress.selectedCharacter].color}`,
                }}
              >
                <span className="text-6xl">
                  {characters[userProgress.selectedCharacter].emoji}
                </span>
                <div className="text-center">
                  <h3 className="text-xl font-bold">
                    {characters[userProgress.selectedCharacter].name}
                  </h3>
                  <p className="text-gray-400">
                    {characters[userProgress.selectedCharacter].title}
                  </p>
                  <p className="text-sm text-gray-500 mt-2 max-w-md">
                    {characters[userProgress.selectedCharacter].description}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-4xl mb-4">🌟</div>
              <p className="text-gray-400">No character selected yet</p>
              <button
                onClick={openCharacterSelectionModal}
                className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition-all"
              >
                Choose Your Path
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <div className="text-3xl mb-2">⭐</div>
          <div className="text-2xl font-bold text-yellow-400">
            Level {getLevel()}
          </div>
          <div className="text-gray-400">Current Level</div>
          <div className="mt-3">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${(getCurrentLevelXp() / 1000) * 100}%`,
                }}
              />
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {getCurrentLevelXp()}/{1000} XP
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <Trophy className="w-8 h-8 mx-auto mb-2 text-blue-400" />
          <div className="text-2xl font-bold text-blue-400">
            {completedQuests}
          </div>
          <div className="text-gray-400">Quests Completed</div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <Award className="w-8 h-8 mx-auto mb-2 text-purple-400" />
          <div className="text-2xl font-bold text-purple-400">
            {totalAchievements}
          </div>
          <div className="text-gray-400">Achievements</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-green-400" />
            Recent Activity
          </h3>

          <div className="space-y-3">
            {Object.entries(userProgress.quests)
              .filter(([_, quest]) => quest.status === "completed")
              .slice(-5)
              .reverse()
              .map(([questId, quest]) => (
                <div
                  key={questId}
                  className="flex items-center gap-3 p-3 bg-gray-700 rounded"
                >
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <div className="flex-1">
                    <div className="font-medium">
                      Completed Quest: {questId}
                    </div>
                    <div className="text-sm text-gray-400">
                      {quest.completedAt
                        ? new Date(quest.completedAt).toLocaleDateString()
                        : "Recently"}
                    </div>
                  </div>
                </div>
              ))}

            {completedQuests === 0 && (
              <div className="text-center py-6 text-gray-400">
                <Target className="w-8 h-8 mx-auto mb-2" />
                <p>No completed quests yet</p>
                <p className="text-sm">
                  Start your journey to see your progress here!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="mb-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-400" />
            Achievements
          </h3>

          {userProgress.achievements && userProgress.achievements.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userProgress.achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-700 rounded"
                >
                  <div className="text-2xl">{achievement.icon || "🏆"}</div>
                  <div>
                    <div className="font-medium">{achievement.name}</div>
                    <div className="text-sm text-gray-400">
                      {achievement.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-400">
              <Award className="w-8 h-8 mx-auto mb-2" />
              <p>No achievements unlocked yet</p>
              <p className="text-sm">
                Complete quests and challenges to earn achievements!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="text-center">
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => router.push("/journey")}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Continue Journey
          </button>

          <button
            onClick={() => router.push("/skills")}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg transition-all flex items-center gap-2"
          >
            <Target className="w-4 h-4" />
            View Skills
          </button>
        </div>
      </div>
    </PageLayout>
  );
};
