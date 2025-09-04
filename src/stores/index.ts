import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { enableMapSet } from "immer";
import type { AppStore } from "./types";
import type {
  UserProgress,
  QuestProgress,
  QuestId,
  CharacterId,
  Achievement,
  Quest,
} from "@/lib/types";
import {
  getFoundationQuests,
  getCharacterQuests,
  getQuestById,
} from "@/lib/quest-data";

// Enable MapSet support for Immer to handle Sets and Maps
enableMapSet();

const initialUserProgress: UserProgress = {
  skills: {},
  totalSkillLevels: 0,
  masteredSkills: [],
  quests: {},
  completedQuests: [],
  selectedCharacter: undefined,
  characterProgress: {
    "sound-designer": {
      characterId: "sound-designer",
      coreSkillsLevel: 0,
      totalSkillsLevel: 0,
      milestones: [],
      specializationScore: 0,
      titleHistory: [],
    },
    vocalist: {
      characterId: "vocalist",
      coreSkillsLevel: 0,
      totalSkillsLevel: 0,
      milestones: [],
      specializationScore: 0,
      titleHistory: [],
    },
    dj: {
      characterId: "dj",
      coreSkillsLevel: 0,
      totalSkillsLevel: 0,
      milestones: [],
      specializationScore: 0,
      titleHistory: [],
    },
    producer: {
      characterId: "producer",
      coreSkillsLevel: 0,
      totalSkillsLevel: 0,
      milestones: [],
      specializationScore: 0,
      titleHistory: [],
    },
  },
  totalXP: 0,
  totalTimeSpent: 0,
  achievements: [],
  focusAreas: [],
};

export const useAppStore = create<AppStore>()(
  devtools(
    persist(
      immer((set, get) => ({
        // Initial State
        user: initialUserProgress,
        currentView: "journey",
        selectedQuest: null,
        availableQuests: [],
        questProgress: {},
        selectedCharacter: null,
        characterProgress: initialUserProgress.characterProgress,
        showCharacterSelectionModal: false,
        levelUpNotification: { visible: false, level: 0, xp: 0 },
        achievementNotification: { visible: false, achievement: null },
        socialShare: { visible: false },
        isInitialized: false,
        isLoading: false,

        // Progress Actions
        updateUserProgress: (updates) =>
          set((state) => {
            Object.assign(state.user, updates);
          }),

        awardXP: (amount) =>
          set((state) => {
            const oldLevel = get().calculateLevel(state.user.totalXP).level;
            state.user.totalXP += amount;
            const newLevel = get().calculateLevel(state.user.totalXP).level;

            if (newLevel > oldLevel) {
              get().showLevelUp(newLevel, amount);
            }
          }),

        calculateLevel: (xp) => {
          const targetXP = xp ?? get().user.totalXP;
          const xpRequirements = [
            0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700, 3250,
          ];

          let level = 1;
          let progress = 0;

          for (let i = xpRequirements.length - 1; i >= 0; i--) {
            if (targetXP >= xpRequirements[i]) {
              level = i + 1;

              // Calculate progress to next level
              const currentLevelXP = xpRequirements[i];
              const nextLevelXP =
                xpRequirements[i + 1] || xpRequirements[i] + 500;
              const progressXP = targetXP - currentLevelXP;
              const levelRange = nextLevelXP - currentLevelXP;
              progress = Math.min(100, (progressXP / levelRange) * 100);
              break;
            }
          }

          return { level, progress };
        },

        updateSkill: (skillId, xp) =>
          set((state) => {
            if (!state.user.skills[skillId]) {
              state.user.skills[skillId] = {
                skillId,
                currentLevel: 1,
                currentXP: 0,
                totalXP: 0,
                status: "learning",
                xpHistory: [],
                milestones: [],
                practiceTime: 0,
              };
            }
            state.user.skills[skillId].totalXP += xp;
            state.user.skills[skillId].currentXP += xp;
          }),

        // Quest Actions
        startQuest: (questId) =>
          set((state) => {
            if (get().getQuestStatus(questId) !== "available") return;

            const quest = getQuestById(questId);
            if (!quest) return;

            state.user.quests[questId] = {
              questId,
              status: "in-progress",
              completedStages: new Set(),
              completedChallenges: new Set(),
              startedAt: new Date(),
              timeSpent: 0,
              skillXPEarned: {},
            };

            state.selectedQuest = questId;
            get().saveProgress();
          }),

        completeStage: (questId, stageId) =>
          set((state) => {
            const progress = state.user.quests[questId];
            if (!progress) return;

            progress.completedStages.add(stageId);

            // Check if quest is complete
            const quest = getQuestById(questId);
            if (
              quest &&
              progress.completedStages.size === quest.stages.length
            ) {
              get().completeQuest(questId);
            }

            get().saveProgress();
          }),

        completeChallenge: (questId, challengeId) =>
          set((state) => {
            const progress = state.user.quests[questId];
            if (!progress) return;

            progress.completedChallenges.add(challengeId);
            get().saveProgress();
          }),

        completeQuest: (questId) =>
          set((state) => {
            const progress = state.user.quests[questId];
            if (!progress) return;

            progress.status = "completed";
            progress.completedAt = new Date();

            // Add to completed quests if not already there
            if (!state.user.completedQuests.includes(questId)) {
              state.user.completedQuests.push(questId);
            }

            // Award XP and skills
            const quest = getQuestById(questId);
            if (quest) {
              const totalXP = quest.skillsAwarded.reduce(
                (sum, award) => sum + award.experiencePoints,
                0,
              );

              // Award skill XP
              quest.skillsAwarded.forEach((award) => {
                get().updateSkill(award.skillId, award.experiencePoints);
              });

              // Award total XP (this will trigger level up check)
              get().awardXP(totalXP);
            }

            // Update character progress
            if (state.user.selectedCharacter) {
              get().updateCharacterProgress(state.user.selectedCharacter);
            }

            // Check for achievements
            get().checkAndUnlockAchievements();

            // Show social share panel
            if (quest) {
              get().openSharePanel({ quest });
            }

            get().saveProgress();
          }),

        getQuestStatus: (questId) => {
          const state = get();
          const progress = state.user.quests[questId];

          if (!progress) {
            // Check if prerequisites are met
            const quest = getQuestById(questId);
            if (!quest) return "locked";

            const prereqsMet = quest.prerequisiteQuests.every(
              (prereqId: QuestId) =>
                state.user.quests[prereqId]?.status === "completed",
            );

            return prereqsMet ? "available" : "locked";
          }

          return progress.status;
        },

        getAvailableQuests: () => {
          const state = get();
          const allQuests = [...getFoundationQuests()];

          if (state.user.selectedCharacter) {
            allQuests.push(...getCharacterQuests(state.user.selectedCharacter));
          }

          return allQuests
            .filter((quest) => get().getQuestStatus(quest.id) === "available")
            .map((quest) => quest.id);
        },

        // Character Actions
        selectCharacter: (characterId) =>
          set((state) => {
            state.user.selectedCharacter = characterId;
            state.selectedCharacter = characterId;
            get().checkAndUnlockAchievements();
            get().saveProgress();
          }),

        canSelectCharacter: () => {
          const foundationQuests = getFoundationQuests();
          const completedFoundation = foundationQuests.filter(
            (quest) => get().user.quests[quest.id]?.status === "completed",
          ).length;

          return foundationQuests.length > 0
            ? (completedFoundation / foundationQuests.length) * 100 >= 60
            : false;
        },

        updateCharacterProgress: (characterId) =>
          set((state) => {
            const charQuests = getCharacterQuests(characterId);
            const completedQuests = charQuests.filter(
              (quest) => state.user.quests[quest.id]?.status === "completed",
            ).length;

            // Calculate average skill levels for this character
            const relevantSkills = Object.values(state.user.skills);
            const avgSkillLevel =
              relevantSkills.length > 0
                ? relevantSkills.reduce(
                    (sum, skill) => sum + skill.currentLevel,
                    0,
                  ) / relevantSkills.length
                : 0;

            state.user.characterProgress[characterId] = {
              characterId,
              coreSkillsLevel: avgSkillLevel,
              totalSkillsLevel: avgSkillLevel,
              milestones:
                state.user.characterProgress[characterId]?.milestones || [],
              specializationScore:
                charQuests.length > 0
                  ? Math.round((completedQuests / charQuests.length) * 100)
                  : 0,
              titleHistory:
                state.user.characterProgress[characterId]?.titleHistory || [],
            };
          }),

        getCharacterStats: (characterId) => {
          return (
            get().user.characterProgress[characterId] || {
              characterId,
              coreSkillsLevel: 0,
              totalSkillsLevel: 0,
              milestones: [],
              specializationScore: 0,
              titleHistory: [],
            }
          );
        },

        // UI Actions
        setView: (view, questId) =>
          set((state) => {
            state.currentView = view;
            if (questId) {
              state.selectedQuest = questId;
            } else if (view !== "quest-tutorial") {
              state.selectedQuest = null;
            }
          }),

        showLevelUp: (level, xp) =>
          set((state) => {
            state.levelUpNotification = { visible: true, level, xp };
          }),

        showAchievement: (achievement) =>
          set((state) => {
            state.achievementNotification = { visible: true, achievement };
          }),

        dismissNotification: (type) =>
          set((state) => {
            if (type === "levelUp") {
              state.levelUpNotification = { visible: false, level: 0, xp: 0 };
            } else if (type === "achievement") {
              state.achievementNotification = {
                visible: false,
                achievement: null,
              };
            }
          }),

        openCharacterSelectionModal: () =>
          set((state) => {
            state.showCharacterSelectionModal = true;
          }),

        closeCharacterSelectionModal: () =>
          set((state) => {
            state.showCharacterSelectionModal = false;
          }),

        openSharePanel: (data) =>
          set((state) => {
            state.socialShare = { visible: true, ...data };
          }),

        closeSharePanel: () =>
          set((state) => {
            state.socialShare = { visible: false };
          }),

        // Achievement Actions
        unlockAchievement: (achievement) =>
          set((state) => {
            if (!get().hasAchievement(achievement.id)) {
              state.user.achievements.push(achievement);
              get().showAchievement(achievement);
            }
          }),

        hasAchievement: (achievementId) => {
          return get().user.achievements.some((a) => a.id === achievementId);
        },

        checkAndUnlockAchievements: () => {
          const state = get();
          const newAchievements: Achievement[] = [];

          // Foundation achievements
          const foundationQuests = getFoundationQuests();
          const completedFoundation = foundationQuests.filter(
            (quest) => state.user.quests[quest.id]?.status === "completed",
          ).length;

          const foundationProgress =
            foundationQuests.length > 0
              ? (completedFoundation / foundationQuests.length) * 100
              : 0;

          if (
            foundationProgress >= 100 &&
            !get().hasAchievement("foundation-master")
          ) {
            newAchievements.push({
              id: "foundation-master",
              name: "Foundation Master",
              description: "Complete all foundation quests",
              icon: "⚡",
              category: "foundation",
              unlockedAt: new Date(),
            });
          }

          // First quest achievement
          const completedQuests = Object.values(state.user.quests).filter(
            (q) => q.status === "completed",
          ).length;

          if (completedQuests >= 1 && !get().hasAchievement("first-steps")) {
            newAchievements.push({
              id: "first-steps",
              name: "First Steps",
              description: "Completed your first quest",
              icon: "👶",
              category: "foundation",
              unlockedAt: new Date(),
            });
          }

          // XP milestones
          if (
            state.user.totalXP >= 500 &&
            !get().hasAchievement("xp-collector")
          ) {
            newAchievements.push({
              id: "xp-collector",
              name: "XP Collector",
              description: "Earned 500 total XP",
              icon: "💎",
              category: "special",
              unlockedAt: new Date(),
            });
          }

          // Character selection achievement
          if (
            state.user.selectedCharacter &&
            !get().hasAchievement("path-chosen")
          ) {
            newAchievements.push({
              id: "path-chosen",
              name: "Path Chosen",
              description: "Selected your character specialization",
              icon: "🎭",
              category: "character",
              unlockedAt: new Date(),
            });
          }

          // Unlock new achievements
          newAchievements.forEach((achievement) => {
            get().unlockAchievement(achievement);
          });
        },

        // Persistence Actions
        loadProgress: () => {
          // This will be handled by Zustand persist middleware
          // No manual localStorage handling needed
        },

        saveProgress: () => {
          // This will be handled by Zustand persist middleware
          // No manual localStorage handling needed
        },

        initializeDemoProgress: () =>
          set((state) => {
            // Complete first two foundation quests
            state.user.quests["linux-audio-setup"] = {
              questId: "linux-audio-setup",
              status: "completed",
              completedStages: new Set([
                "audio-drivers-comparison",
                "pipewire-setup",
              ]),
              completedChallenges: new Set([
                "driver-identification",
                "pipewire-configuration",
              ]),
              startedAt: new Date(Date.now() - 86400000), // 1 day ago
              completedAt: new Date(Date.now() - 43200000), // 12 hours ago
              timeSpent: 90,
              skillXPEarned: {},
            };

            state.user.quests["interface-navigation"] = {
              questId: "interface-navigation",
              status: "completed",
              completedStages: new Set(["overview", "panel-system"]),
              completedChallenges: new Set(["navigation-speed-test"]),
              startedAt: new Date(Date.now() - 43200000),
              completedAt: new Date(Date.now() - 21600000), // 6 hours ago
              timeSpent: 45,
              skillXPEarned: {},
            };

            state.user.completedQuests = [
              "linux-audio-setup",
              "interface-navigation",
            ];
            state.user.totalXP = 300;
            state.isInitialized = true;

            get().checkAndUnlockAchievements();
            get().saveProgress();
          }),
      })),
      {
        name: "bitwig-quest-store",
        partialize: (state) => ({
          user: {
            ...state.user,
            quests: Object.fromEntries(
              Object.entries(state.user.quests).map(([id, quest]) => [
                id,
                {
                  ...quest,
                  completedStages: Array.from(quest.completedStages),
                  completedChallenges: Array.from(quest.completedChallenges),
                },
              ]),
            ),
          },
          selectedCharacter: state.selectedCharacter,
          showCharacterSelectionModal: state.showCharacterSelectionModal,
          isInitialized: state.isInitialized,
        }),
        onRehydrateStorage: () => (state, error) => {
          if (error) {
            console.error("Error rehydrating store:", error);
            return;
          }
          if (state) {
            // Convert Set objects back from arrays after rehydration
            Object.values(state.user.quests).forEach((quest: any) => {
              if (Array.isArray(quest.completedStages)) {
                quest.completedStages = new Set(quest.completedStages);
              }
              if (Array.isArray(quest.completedChallenges)) {
                quest.completedChallenges = new Set(quest.completedChallenges);
              }
            });
          }
        },
      },
    ),
    { name: "bitwig-quest" },
  ),
);
