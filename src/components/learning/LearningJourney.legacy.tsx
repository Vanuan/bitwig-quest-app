"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import {
  characters,
  getAllQuests,
  getFoundationQuests,
} from "@/lib/quest-data";
import {
  useUserProgress,
  useQuestActions,
  useCharacterActions,
} from "@/src/stores/hooks";
import type { UserProgress, QuestId, Quest } from "@/lib/types";
import type { MainAppView } from "@/src/stores/types";
import { QuestDisplay } from "@/src/components/quest/QuestDisplay";
import { PageLayout } from "../layout";

interface LearningJourneyProps {
  userProgress: UserProgress;
  onQuestSelect: (questId: QuestId) => void;
  onViewChange: (view: MainAppView) => void;
  onOpenCharacterSelection?: () => void;
}

export const LearningJourney = ({
  userProgress,
  onQuestSelect,
  onViewChange,
  onOpenCharacterSelection,
}: LearningJourneyProps) => {
  const [selectedQuest, setSelectedQuest] = useState<QuestId | null>(null);

  // Use Zustand hooks
  const { getQuestStatus } = useQuestActions();
  const { canSelectCharacter } = useCharacterActions();

  const getAllQuestsWithStatus = () => {
    const questsArray: (Quest & { status: string })[] = [];
    getAllQuests().forEach((quest) => {
      const status = getQuestStatus(quest.id);
      questsArray.push({ ...quest, status });
    });
    return questsArray;
  };

  const quests = getAllQuestsWithStatus();

  const handleQuestSelect = (questId: QuestId) => {
    setSelectedQuest(questId);
    onQuestSelect(questId);
  };

  const handleStageComplete = (questId: QuestId, stageId: string) => {
    // This will be handled by the QuestDisplay component internally
    // through the useQuestState hook
  };

  const renderFoundationQuests = () => (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Foundation Quests</h2>
      <p className="text-gray-400 text-center mb-8">
        Master the fundamentals before choosing your specialization
      </p>
      <div className="space-y-6">
        {quests
          .filter((q) => q.category === "foundation")
          .map((quest) => (
            <QuestDisplay
              key={quest.id}
              mode="node"
              questId={quest.id}
              userProgress={userProgress}
              onQuestSelect={handleQuestSelect}
              onStageComplete={handleStageComplete}
              onViewSkills={() => onViewChange("skill-map")}
              isSelected={quest.id === selectedQuest}
            />
          ))}
      </div>
    </div>
  );

  const renderCharacterPathQuests = () => {
    if (!userProgress.selectedCharacter) return null;

    const character = characters[userProgress.selectedCharacter];

    return (
      <div className="mb-8">
        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">
              {characters[userProgress.selectedCharacter].emoji}
            </span>
            {characters[userProgress.selectedCharacter].name} Specialization
          </h3>
          <div className="space-y-4">
            {quests
              .filter(
                (q) =>
                  q.characterId === userProgress.selectedCharacter &&
                  q.category === "character-path",
              )
              .map((quest) => (
                <QuestDisplay
                  key={quest.id}
                  mode="node"
                  questId={quest.id}
                  userProgress={userProgress}
                  onQuestSelect={handleQuestSelect}
                  onStageComplete={handleStageComplete}
                  onViewSkills={() => onViewChange("skill-map")}
                  isSelected={quest.id === selectedQuest}
                />
              ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 mt-8">
            <Zap className="w-5 h-5 text-purple-400" />
            Cross-Specialization Quests
          </h3>
          <div className="space-y-4">
            {quests
              .filter(
                (q) =>
                  q.characterId !== userProgress.selectedCharacter &&
                  q.category === "character-path",
              )
              .slice(0, 3)
              .map((quest) => (
                <QuestDisplay
                  key={quest.id}
                  mode="node"
                  questId={quest.id}
                  userProgress={userProgress}
                  onQuestSelect={handleQuestSelect}
                  onStageComplete={handleStageComplete}
                  onViewSkills={() => onViewChange("skill-map")}
                  isSelected={quest.id === selectedQuest}
                  isCrossPath={true}
                />
              ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-all"
            onClick={() => onOpenCharacterSelection?.()}
          >
            🔄 Change Path or Multiclass
          </button>
        </div>
      </div>
    );
  };

  const getCoreProgressPercentage = () => {
    const foundationQuests = getFoundationQuests();
    const completedFoundation = foundationQuests.filter(
      (quest) => userProgress.quests[quest.id]?.status === "completed",
    ).length;
    return Math.round((completedFoundation / foundationQuests.length) * 100);
  };

  const renderLockedMessage = () => (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">🔒</div>
      <h2 className="text-2xl font-bold mb-4">Complete Your Foundation</h2>
      <p className="text-gray-400 mb-6">
        Master more core skills to unlock character paths
      </p>
      <div className="max-w-md mx-auto">
        <div className="w-full bg-gray-700 rounded-full h-4 mb-2">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${getCoreProgressPercentage()}%` }}
          />
        </div>
        <div className="text-sm text-gray-400">
          {getCoreProgressPercentage()}% / 60% required
        </div>
      </div>
    </div>
  );

  return (
    <PageLayout
      userProgress={userProgress}
      currentView="journey"
      onViewChange={onViewChange}
      onOpenCharacterSelection={onOpenCharacterSelection}
    >
      {renderFoundationQuests()}

      {userProgress.selectedCharacter && renderCharacterPathQuests()}

      {!userProgress.selectedCharacter && canSelectCharacter() && (
        <div className="text-center mt-8">
          <button
            className="px-6 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition-all"
            onClick={() => onOpenCharacterSelection?.()}
          >
            🌟 Choose Your Path
          </button>
        </div>
      )}

      {!canSelectCharacter() &&
        !userProgress.selectedCharacter &&
        renderLockedMessage()}
    </PageLayout>
  );
};
