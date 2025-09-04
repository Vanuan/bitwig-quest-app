"use client";

import { useRouter } from "next/navigation";
import { useUserProgress, useQuestActions } from "@/src/stores/hooks";
import { QuestTutorial } from "../quest";
import type { QuestId } from "@/lib/types";

interface QuestPageProps {
  questId: string;
}

export const QuestPage = ({ questId }: QuestPageProps) => {
  const router = useRouter();
  const userProgress = useUserProgress();
  const { completeStage, completeChallenge, completeQuest } = useQuestActions();

  const handleStageComplete = (questId: QuestId, stageId: string) => {
    completeStage(questId, stageId);
  };

  const handleChallengeComplete = (questId: QuestId, challengeId: string) => {
    completeChallenge(questId, challengeId);
  };

  const handleQuestComplete = (questId: QuestId) => {
    completeQuest(questId);
  };

  const handleBackToJourney = () => {
    router.push("/journey");
  };

  return (
    <div className="w-full">
      <QuestTutorial
        questId={questId as QuestId}
        userProgress={userProgress}
        onStageComplete={handleStageComplete}
        onChallengeComplete={handleChallengeComplete}
        onQuestComplete={handleQuestComplete}
        onBack={handleBackToJourney}
      />
    </div>
  );
};
