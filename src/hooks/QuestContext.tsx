"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { QuestId, UserProgress } from "@/lib/types";
import { useQuestState } from "./useQuestState";

interface QuestContextValue {
  questId: QuestId;
  userProgress: UserProgress;
  quest: ReturnType<typeof useQuestState>["quest"];
  status: ReturnType<typeof useQuestState>["status"];
  completedStages: string[];
  completedInteractives: Set<string>;
  progressMetrics: ReturnType<typeof useQuestState>["progressMetrics"];
  canStart: boolean;
  canComplete: boolean;
  canCompleteStage: (stageId: string) => boolean;
  getQuestDisplayData: ReturnType<typeof useQuestState>["getQuestDisplayData"];
  onInteractiveComplete: (elementId: string) => void;
  onStageComplete: (stageId: string) => void;
  onChallengeComplete: (challengeId: string) => void;
  onQuestStart: () => void;
  onQuestComplete: () => void;
  resetInteractives: () => void;
}

const QuestContext = createContext<QuestContextValue | undefined>(undefined);

interface QuestProviderProps {
  questId: QuestId;
  userProgress: UserProgress;
  children: ReactNode;
}

export function QuestProvider({
  questId,
  userProgress,
  children,
}: QuestProviderProps) {
  const questState = useQuestState(questId);

  const contextValue: QuestContextValue = {
    questId,
    userProgress,
    quest: questState.quest,
    status: questState.status,
    completedStages: questState.completedStages,
    completedInteractives: questState.completedInteractives,
    progressMetrics: questState.progressMetrics,
    canStart: questState.canStart,
    canComplete: questState.canComplete,
    canCompleteStage: questState.canCompleteStage,
    getQuestDisplayData: questState.getQuestDisplayData,
    onInteractiveComplete: questState.handleInteractiveComplete,
    onStageComplete: questState.handleStageComplete,
    onChallengeComplete: questState.handleChallengeComplete,
    onQuestStart: questState.handleQuestStart,
    onQuestComplete: questState.handleQuestComplete,
    resetInteractives: questState.resetInteractives,
  };

  return (
    <QuestContext.Provider value={contextValue}>
      {children}
    </QuestContext.Provider>
  );
}

export function useQuestContext(): QuestContextValue {
  const context = useContext(QuestContext);
  if (context === undefined) {
    throw new Error("useQuestContext must be used within a QuestProvider");
  }
  return context;
}

// Hook for optional quest context (returns null if not in provider)
export function useOptionalQuestContext(): QuestContextValue | null {
  return useContext(QuestContext) ?? null;
}
