"use client";

import { useState } from "react";
import {
  Trophy,
  Star,
  Zap,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Lock,
} from "lucide-react";
import type { UserProgress, Achievement } from "@/lib/types";
import { characters } from "@/lib/quest-data";
import { useUserProgress, useProgressActions } from "@/src/stores/hooks";
import type { MainAppView } from "@/src/stores/types";
import { PageLayout } from "../layout";

interface CharacterProgressDashboardProps {
  userProgress: UserProgress;
  onViewChange: (view: MainAppView) => void;
  onOpenCharacterSelection?: () => void;
}

export function CharacterDashboard({
  userProgress,
  onViewChange,
  onOpenCharacterSelection,
}: CharacterProgressDashboardProps) {
  const [selectedTab, setSelectedTab] = useState<
    "overview" | "achievements" | "stats"
  >("overview");
  const { calculateLevel } = useProgressActions();

  const calculateLevelProgress = (
    xp: number,
  ): {
    level: number;
    currentXP: number;
    nextLevelXP: number;
    progress: number;
  } => {
    const xpRequirements = [
      0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700, 3250,
    ];

    let level = 1;
    for (let i = xpRequirements.length - 1; i >= 0; i--) {
      if (xp >= xpRequirements[i]) {
        level = i + 1;
        break;
      }
    }

    const currentLevelXP = xpRequirements[level - 1] || 0;
    const nextLevelXP =
      xpRequirements[level] || xpRequirements[xpRequirements.length - 1] + 500;
    const currentXP = xp - currentLevelXP;
    const xpForNextLevel = nextLevelXP - currentLevelXP;
    const progress = Math.min((currentXP / xpForNextLevel) * 100, 100);

    return { level, currentXP, nextLevelXP: xpForNextLevel, progress };
  };

  const { level, currentXP, nextLevelXP, progress } = calculateLevelProgress(
    userProgress.totalXP,
  );

  const getRecentAchievements = (): Achievement[] => {
    return [...userProgress.achievements]
      .sort(
        (a, b) =>
          new Date(b.unlockedAt).getTime() - new Date(a.unlockedAt).getTime(),
      )
      .slice(0, 3);
  };

  const getCharacterStats = () => {
    if (!userProgress.selectedCharacter) return null;

    const character = characters[userProgress.selectedCharacter];
    const charProgress =
      userProgress.characterProgress[userProgress.selectedCharacter];

    return { character, progress: charProgress };
  };

  const renderOverview = () => {
    const characterStats = getCharacterStats();
    const recentAchievements = getRecentAchievements();

    return (
      <div className="space-y-6">
        {/* Level and XP Section */}
        <div className="bg-gradient-to-r from-blue-900 to-purple-900 bg-opacity-50 rounded-xl p-6 border border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold text-white">Level {level}</h3>
              <p className="text-blue-200">Bitwig Studio Apprentice</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-400">
                {userProgress.totalXP}
              </div>
              <div className="text-sm text-blue-200">Total XP</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm text-blue-200 mb-1">
              <span>{currentXP} XP</span>
              <span>{nextLevelXP} XP to next level</span>
            </div>
            <div className="w-full bg-blue-900 bg-opacity-50 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-400 to-purple-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xl font-bold text-white">
                {Math.round(
                  (userProgress.completedQuests.length /
                    Object.keys(userProgress.quests).length) *
                    100,
                )}
                %
              </div>
              <div className="text-xs text-blue-200">Foundation</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">
                {userProgress.achievements.length}
              </div>
              <div className="text-xs text-blue-200">Achievements</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">
                {userProgress.totalSkillLevels}
              </div>
              <div className="text-xs text-blue-200">Skill Levels</div>
            </div>
          </div>
        </div>

        {/* Character Progress */}
        {characterStats && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-600">
            <div className="flex items-center gap-4 mb-4">
              <div
                className="text-4xl p-3 rounded-full"
                style={{
                  backgroundColor: characterStats.character.color + "20",
                }}
              >
                {characterStats.character.emoji}
              </div>
              <div>
                <h3
                  className="text-xl font-bold"
                  style={{ color: characterStats.character.color }}
                >
                  {characterStats.character.name}
                </h3>
                <p className="text-gray-400">
                  {characterStats.character.title}
                </p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Character Progress</span>
                <span>
                  {Math.round(characterStats.progress.coreSkillsLevel * 10)}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round(characterStats.progress.coreSkillsLevel * 10)}%`,
                    backgroundColor: characterStats.character.color,
                  }}
                />
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-400 mb-2">
                Core Skills Avg Level
              </div>
              <div className="text-2xl font-bold text-white">
                {characterStats.progress.coreSkillsLevel.toFixed(1)}
              </div>
            </div>
          </div>
        )}

        {/* Recent Achievements */}
        {recentAchievements.length > 0 && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-600">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Recent Achievements
            </h3>
            <div className="space-y-3">
              {recentAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-center gap-3 p-3 bg-gray-750 rounded-lg"
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium text-white">
                      {achievement.name}
                    </div>
                    <div className="text-sm text-gray-400">
                      {achievement.description}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setSelectedTab("achievements")}
              className="mt-4 text-blue-400 hover:text-blue-300 text-sm transition-all"
            >
              View All Achievements →
            </button>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onViewChange("journey")}
            className="p-4 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all text-center"
          >
            <Target className="w-6 h-6 mx-auto mb-2" />
            <div className="font-medium">Continue Learning</div>
            <div className="text-sm opacity-80">Return to Skill Tree</div>
          </button>

          {!userProgress.selectedCharacter && (
            <button
              onClick={() => onOpenCharacterSelection?.()}
              className="p-4 bg-purple-600 hover:bg-purple-500 rounded-lg transition-all text-center"
            >
              <Star className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Choose Path</div>
              <div className="text-sm opacity-80">Select Character</div>
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderAchievements = () => {
    const achievementsByCategory = userProgress.achievements.reduce(
      (acc, achievement) => {
        if (!acc[achievement.category]) acc[achievement.category] = [];
        acc[achievement.category].push(achievement);
        return acc;
      },
      {} as Record<string, Achievement[]>,
    );

    const categoryIcons = {
      foundation: "⚡",
      character: "🎭",
      community: "👥",
      special: "✨",
    };

    const categoryNames = {
      foundation: "Foundation Mastery",
      character: "Character Specialization",
      community: "Community Engagement",
      special: "Special Achievements",
    };

    return (
      <div className="space-y-6">
        {Object.entries(categoryNames).map(([category, name]) => {
          const achievements = achievementsByCategory[category] || [];

          return (
            <div
              key={category}
              className="bg-gray-800 rounded-xl p-6 border border-gray-600"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">
                  {categoryIcons[category as keyof typeof categoryIcons]}
                </span>
                {name}
                <span className="text-sm text-gray-400 ml-auto">
                  ({achievements.length})
                </span>
              </h3>

              {achievements.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className="p-4 bg-gray-750 rounded-lg border border-gray-600"
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-3xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <div className="font-bold text-white mb-1">
                            {achievement.name}
                          </div>
                          <div className="text-sm text-gray-400 mb-2">
                            {achievement.description}
                          </div>
                          <div className="text-xs text-gray-500">
                            Unlocked{" "}
                            {new Date(
                              achievement.unlockedAt,
                            ).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Lock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No achievements in this category yet</p>
                  <p className="text-sm">
                    Keep learning to unlock achievements!
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderStats = () => {
    const completedQuests = Object.values(userProgress.quests).filter(
      (q) => q.status === "completed",
    ).length;
    const totalTimeSpent = Object.values(userProgress.quests).reduce(
      (total, quest) => total + (quest.timeSpent || 0),
      0,
    );
    const averageQuestTime =
      completedQuests > 0 ? Math.round(totalTimeSpent / completedQuests) : 0;

    return (
      <div className="space-y-6">
        {/* Learning Stats */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-600">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            Learning Statistics
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">
                {completedQuests}
              </div>
              <div className="text-sm text-gray-400">Quests Completed</div>
            </div>
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-green-400">
                {Math.round(totalTimeSpent / 60)}h
              </div>
              <div className="text-sm text-gray-400">Time Invested</div>
            </div>
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-purple-400">
                {averageQuestTime}m
              </div>
              <div className="text-sm text-gray-400">Avg Quest Time</div>
            </div>
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">
                {userProgress.achievements.length}
              </div>
              <div className="text-sm text-gray-400">Achievements</div>
            </div>
          </div>
        </div>

        {/* Community Stats */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-600">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-orange-400" />
            Community Engagement
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-orange-400">
                {userProgress.masteredSkills.length}
              </div>
              <div className="text-sm text-gray-400">Skills Mastered</div>
            </div>
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-pink-400">
                {userProgress.achievements.length}
              </div>
              <div className="text-sm text-gray-400">Total Achievements</div>
            </div>
            <div className="text-center p-4 bg-gray-750 rounded-lg">
              <div className="text-2xl font-bold text-cyan-400">
                {Math.round(userProgress.totalTimeSpent / 60)}
              </div>
              <div className="text-sm text-gray-400">Hours Practiced</div>
            </div>
          </div>
        </div>

        {/* Progress Timeline */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-600">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-400" />
            Recent Activity
          </h3>

          <div className="space-y-3">
            {[...Object.values(userProgress.quests)]
              .filter((quest) => quest.completedAt)
              .sort(
                (a, b) =>
                  new Date(b.completedAt!).getTime() -
                  new Date(a.completedAt!).getTime(),
              )
              .slice(0, 5)
              .map((quest) => (
                <div
                  key={quest.questId}
                  className="flex items-center gap-3 p-3 bg-gray-750 rounded-lg"
                >
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-white font-medium">
                      Completed Quest
                    </div>
                    <div className="text-sm text-gray-400">{quest.questId}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {quest.completedAt &&
                      new Date(quest.completedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <PageLayout
      userProgress={userProgress}
      currentView="dashboard"
      onViewChange={onViewChange}
      onOpenCharacterSelection={onOpenCharacterSelection}
      title="Profile"
      subtitle="Track your journey through Bitwig mastery"
      className="max-w-6xl"
    >
      {/* Header with XP Display */}
      <div className="flex items-center justify-between mb-6">
        <div></div>
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" />
          <span className="text-lg font-bold text-yellow-400">
            {userProgress.totalXP} XP
          </span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 mb-6 bg-gray-800 p-1 rounded-lg">
        {[
          { id: "overview", label: "Overview", icon: TrendingUp },
          { id: "achievements", label: "Achievements", icon: Trophy },
          { id: "stats", label: "Statistics", icon: Target },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setSelectedTab(id as any)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded transition-all ${
              selectedTab === id
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {selectedTab === "overview" && renderOverview()}
      {selectedTab === "achievements" && renderAchievements()}
      {selectedTab === "stats" && renderStats()}
    </PageLayout>
  );
}
