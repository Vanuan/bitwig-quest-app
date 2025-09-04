"use client";

import { useState, useCallback, useMemo } from "react";
import { QuestId, QuestStage, UserProgress } from "@/lib/types";
import { getQuestById } from "@/lib/quest-data";
import { useQuestProgress, useQuestActions } from "@/src/stores/hooks";

export interface QuestDisplayData {
  quest: ReturnType<typeof getQuestById>;
  status: "available" | "locked" | "in_progress" | "completed";
  completedStages: string[];
  totalStages: number;
  progressPercentage: number;
  canStart: boolean;
  canComplete: boolean;
}

export function useQuestState(questId: QuestId) {
  const quest = getQuestById(questId);
  const questProgress = useQuestProgress(questId);
  const {
    getQuestStatus,
    startQuest,
    completeStage,
    completeChallenge,
    completeQuest,
  } = useQuestActions();

  const [completedInteractives, setCompletedInteractives] = useState<
    Set<string>
  >(new Set());
  const [localCompletedStages, setLocalCompletedStages] = useState<Set<string>>(
    new Set(),
  );

  // Get quest status from store
  const status = useMemo(
    () => getQuestStatus(questId),
    [questId, getQuestStatus],
  );

  // Calculate completed stages from both store and local state
  const completedStages = useMemo(() => {
    const storeCompleted = questProgress?.completedStages
      ? Array.from(questProgress.completedStages)
      : [];
    const localCompleted = Array.from(localCompletedStages);
    return [...new Set([...storeCompleted, ...localCompleted])];
  }, [questProgress?.completedStages, localCompletedStages]);

  // Calculate progress metrics
  const progressMetrics = useMemo(() => {
    if (!quest) return { totalStages: 0, progressPercentage: 0 };

    const totalStages = quest.stages.length;
    const progressPercentage =
      totalStages > 0
        ? Math.round((completedStages.length / totalStages) * 100)
        : 0;

    return { totalStages, progressPercentage };
  }, [quest, completedStages]);

  // Check if stage can be completed
  const canCompleteStage = useCallback(
    (stageId: string) => {
      if (!quest) return false;

      const stage = quest.stages.find((s) => s.id === stageId);
      if (!stage) return false;

      // Check if all required interactive elements are completed
      if (stage.content?.interactive) {
        const requiredInteractives = stage.content.interactive.filter(
          (el: any) => el.required !== false,
        );
        const allRequiredCompleted = requiredInteractives.every((el: any) =>
          completedInteractives.has(el.id),
        );
        if (!allRequiredCompleted) return false;
      }

      return !completedStages.includes(stageId);
    },
    [quest, completedInteractives, completedStages],
  );

  // Check if quest can be started
  const canStart = useMemo(() => {
    return status === "available";
  }, [status]);

  // Check if quest can be completed
  const canComplete = useMemo(() => {
    if (!quest || status === "completed") return false;
    return completedStages.length === quest.stages.length;
  }, [quest, status, completedStages]);

  // Get quest display data
  const getQuestDisplayData = useCallback((): QuestDisplayData => {
    return {
      quest,
      status: status as "available" | "locked" | "in_progress" | "completed",
      completedStages,
      totalStages: progressMetrics.totalStages,
      progressPercentage: progressMetrics.progressPercentage,
      canStart,
      canComplete,
    };
  }, [quest, status, completedStages, progressMetrics, canStart, canComplete]);

  // Handle interactive element completion
  const handleInteractiveComplete = useCallback((elementId: string) => {
    setCompletedInteractives((prev) => new Set([...prev, elementId]));
  }, []);

  // Handle stage completion
  const handleStageComplete = useCallback(
    (stageId: string) => {
      if (canCompleteStage(stageId)) {
        // Update local state immediately for UI responsiveness
        setLocalCompletedStages((prev) => new Set([...prev, stageId]));

        // Update store
        completeStage(questId, stageId);
      }
    },
    [questId, canCompleteStage, completeStage],
  );

  // Handle challenge completion
  const handleChallengeComplete = useCallback(
    (challengeId: string) => {
      completeChallenge(questId, challengeId);
    },
    [questId, completeChallenge],
  );

  // Handle quest start
  const handleQuestStart = useCallback(() => {
    if (canStart) {
      startQuest(questId);
    }
  }, [questId, canStart, startQuest]);

  // Handle quest completion
  const handleQuestComplete = useCallback(() => {
    if (canComplete) {
      completeQuest(questId);
    }
  }, [questId, canComplete, completeQuest]);

  // Reset interactive elements (useful when switching stages)
  const resetInteractives = useCallback(() => {
    setCompletedInteractives(new Set());
  }, []);

  return {
    // Data
    quest,
    questProgress,
    status,
    completedStages,
    completedInteractives,
    progressMetrics,

    // Computed properties
    canStart,
    canComplete,
    canCompleteStage,
    getQuestDisplayData,

    // Actions
    handleInteractiveComplete,
    handleStageComplete,
    handleChallengeComplete,
    handleQuestStart,
    handleQuestComplete,
    resetInteractives,

    // State setters (for advanced use cases)
    setCompletedInteractives,
    setLocalCompletedStages,
  };
}
