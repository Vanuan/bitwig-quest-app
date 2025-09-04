import React from "react";
import { useAppStore } from "./index";
import type { UserProgress, QuestId, CharacterId } from "@/lib/types";
import type {
  MainAppView,
  LevelUpNotification,
  AchievementNotification,
  SocialShareState,
} from "./types";

// Progress hooks
export const useUserProgress = (): UserProgress =>
  useAppStore((state) => state.user);

export const useProgressActions = () => {
  const awardXP = useAppStore((state) => state.awardXP);
  const updateSkill = useAppStore((state) => state.updateSkill);
  const calculateLevel = useAppStore((state) => state.calculateLevel);
  const initializeDemoProgress = useAppStore(
    (state) => state.initializeDemoProgress,
  );
  const loadProgress = useAppStore((state) => state.loadProgress);
  const saveProgress = useAppStore((state) => state.saveProgress);

  return React.useMemo(
    () => ({
      awardXP,
      updateSkill,
      calculateLevel,
      initializeDemoProgress,
      loadProgress,
      saveProgress,
    }),
    [
      awardXP,
      updateSkill,
      calculateLevel,
      initializeDemoProgress,
      loadProgress,
      saveProgress,
    ],
  );
};

export const useIsInitialized = (): boolean =>
  useAppStore((state) => state.isInitialized);

// Quest hooks
export const useQuestActions = () => {
  const startQuest = useAppStore((state) => state.startQuest);
  const completeStage = useAppStore((state) => state.completeStage);
  const completeChallenge = useAppStore((state) => state.completeChallenge);
  const completeQuest = useAppStore((state) => state.completeQuest);
  const getQuestStatus = useAppStore((state) => state.getQuestStatus);
  const getAvailableQuests = useAppStore((state) => state.getAvailableQuests);

  return React.useMemo(
    () => ({
      startQuest,
      completeStage,
      completeChallenge,
      completeQuest,
      getQuestStatus,
      getAvailableQuests,
    }),
    [
      startQuest,
      completeStage,
      completeChallenge,
      completeQuest,
      getQuestStatus,
      getAvailableQuests,
    ],
  );
};

export const useSelectedQuest = (): QuestId | null =>
  useAppStore((state) => state.selectedQuest);

export const useQuestProgress = (questId: QuestId) =>
  useAppStore((state) => state.user.quests[questId]);

export const useAvailableQuests = (): QuestId[] =>
  useAppStore((state) => state.getAvailableQuests());

// Character hooks
export const useCharacterActions = () => {
  const selectCharacter = useAppStore((state) => state.selectCharacter);
  const canSelectCharacter = useAppStore((state) => state.canSelectCharacter);
  const updateCharacterProgress = useAppStore(
    (state) => state.updateCharacterProgress,
  );
  const getCharacterStats = useAppStore((state) => state.getCharacterStats);

  return React.useMemo(
    () => ({
      selectCharacter,
      canSelectCharacter,
      updateCharacterProgress,
      getCharacterStats,
    }),
    [
      selectCharacter,
      canSelectCharacter,
      updateCharacterProgress,
      getCharacterStats,
    ],
  );
};

export const useSelectedCharacter = (): CharacterId | null =>
  useAppStore((state) => state.selectedCharacter);

export const useCharacterProgress = (characterId?: CharacterId) =>
  useAppStore((state) =>
    characterId ? state.getCharacterStats(characterId) : null,
  );

// UI hooks
export const useCurrentView = (): MainAppView =>
  useAppStore((state) => state.currentView);

export const useShowCharacterSelectionModal = (): boolean =>
  useAppStore((state) => state.showCharacterSelectionModal);

export const useUIActions = () => {
  const setView = useAppStore((state) => state.setView);
  const showLevelUp = useAppStore((state) => state.showLevelUp);
  const showAchievement = useAppStore((state) => state.showAchievement);
  const dismissNotification = useAppStore((state) => state.dismissNotification);
  const openCharacterSelectionModal = useAppStore(
    (state) => state.openCharacterSelectionModal,
  );
  const closeCharacterSelectionModal = useAppStore(
    (state) => state.closeCharacterSelectionModal,
  );
  const openSharePanel = useAppStore((state) => state.openSharePanel);
  const closeSharePanel = useAppStore((state) => state.closeSharePanel);

  return React.useMemo(
    () => ({
      setView,
      showLevelUp,
      showAchievement,
      dismissNotification,
      openCharacterSelectionModal,
      closeCharacterSelectionModal,
      openSharePanel,
      closeSharePanel,
    }),
    [
      setView,
      showLevelUp,
      showAchievement,
      dismissNotification,
      openCharacterSelectionModal,
      closeCharacterSelectionModal,
      openSharePanel,
      closeSharePanel,
    ],
  );
};

// Notification hooks
export const useLevelUpNotification = (): LevelUpNotification =>
  useAppStore((state) => state.levelUpNotification);

export const useAchievementNotification = (): AchievementNotification =>
  useAppStore((state) => state.achievementNotification);

export const useSocialShare = (): SocialShareState =>
  useAppStore((state) => state.socialShare);

// Achievement hooks
export const useAchievementActions = () => {
  const unlockAchievement = useAppStore((state) => state.unlockAchievement);
  const checkAndUnlockAchievements = useAppStore(
    (state) => state.checkAndUnlockAchievements,
  );
  const hasAchievement = useAppStore((state) => state.hasAchievement);

  return React.useMemo(
    () => ({
      unlockAchievement,
      checkAndUnlockAchievements,
      hasAchievement,
    }),
    [unlockAchievement, checkAndUnlockAchievements, hasAchievement],
  );
};

export const useAchievements = () =>
  useAppStore((state) => state.user.achievements);

// Derived state hooks
export const useUserLevel = () =>
  useAppStore((state) => state.calculateLevel());

export const useCompletedQuests = () =>
  useAppStore((state) => state.user.completedQuests);

export const useFoundationProgress = () => {
  return useAppStore((state) => {
    const { getFoundationQuests } = require("@/lib/quest-data");
    const foundationQuests = getFoundationQuests();
    const completedFoundation = foundationQuests.filter(
      (quest: any) => state.user.quests[quest.id]?.status === "completed",
    ).length;

    return foundationQuests.length > 0
      ? Math.round((completedFoundation / foundationQuests.length) * 100)
      : 0;
  });
};

// Combined hooks for complex operations
export const useQuestNavigation = () => {
  const setView = useAppStore((state) => state.setView);
  const startQuest = useAppStore((state) => state.startQuest);
  const getQuestStatus = useAppStore((state) => state.getQuestStatus);

  const handleQuestSelect = React.useCallback(
    (questId: QuestId) => {
      const questStatus = getQuestStatus(questId);
      if (questStatus === "available") {
        startQuest(questId);
      }
      setView("quest-tutorial", questId);
    },
    [setView, startQuest, getQuestStatus],
  );

  return React.useMemo(() => ({ handleQuestSelect }), [handleQuestSelect]);
};

export const useCharacterSelection = () => {
  const selectCharacter = useAppStore((state) => state.selectCharacter);
  const closeCharacterSelectionModal = useAppStore(
    (state) => state.closeCharacterSelectionModal,
  );
  const checkAndUnlockAchievements = useAppStore(
    (state) => state.checkAndUnlockAchievements,
  );

  const handleCharacterSelect = React.useCallback(
    (characterId: CharacterId) => {
      selectCharacter(characterId);
      checkAndUnlockAchievements();
      closeCharacterSelectionModal();
    },
    [selectCharacter, closeCharacterSelectionModal, checkAndUnlockAchievements],
  );

  return React.useMemo(
    () => ({ handleCharacterSelect }),
    [handleCharacterSelect],
  );
};

// Utility hook for component initialization
export const useStoreInitialization = () => {
  const isInitialized = useAppStore((state) => state.isInitialized);
  const questCount = useAppStore(
    (state) => Object.keys(state.user.quests).length,
  );
  const initializeDemoProgress = useAppStore(
    (state) => state.initializeDemoProgress,
  );

  const initializeStore = React.useCallback(() => {
    if (!isInitialized && questCount === 0) {
      initializeDemoProgress();
    }
  }, [isInitialized, questCount, initializeDemoProgress]);

  return { initializeStore, isInitialized };
};
