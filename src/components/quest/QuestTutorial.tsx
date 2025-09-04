"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Circle,
  Book,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Trophy,
  Clock,
  Target,
  Star,
} from "lucide-react";
import type { UserProgress, QuestId } from "@/lib/types";
import { getQuestById } from "@/lib/quest-data";
import { QuestContent } from "./QuestContent";
import { useQuestProgress, useQuestActions } from "@/src/stores/hooks";
import {
  QuestProvider,
  useOptionalQuestContext,
} from "@/src/hooks/QuestContext";

interface BitwigQuestTutorialProps {
  questId: QuestId;
  userProgress: UserProgress;
  onStageComplete: (questId: QuestId, stageId: string) => void;
  onChallengeComplete: (questId: QuestId, challengeId: string) => void;
  onQuestComplete: (questId: QuestId) => void;
  onBack: () => void;
}

function QuestTutorialInner({
  onStageComplete,
  onChallengeComplete,
  onQuestComplete,
  onBack,
}: Omit<BitwigQuestTutorialProps, "questId" | "userProgress">) {
  const questContext = useOptionalQuestContext();

  if (!questContext) {
    throw new Error("QuestTutorialInner must be used within QuestProvider");
  }

  const {
    questId,
    quest,
    completedStages,
    completedInteractives,
    onInteractiveComplete,
    onStageComplete: handleStageComplete,
  } = questContext;
  const [currentStage, setCurrentStage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stageStartTime, setStageStartTime] = useState<Date>(new Date());

  // Use Zustand hooks for additional functionality
  const questProgress = useQuestProgress(questId);
  const { startQuest } = useQuestActions();

  useEffect(() => {
    if (quest && !questProgress) {
      // Quest hasn't been started yet, start it automatically
      console.log("[v0] Starting quest:", questId);
      startQuest(questId);
    }
  }, [quest, questProgress, questId, startQuest]);

  useEffect(() => {
    if (questProgress && questProgress.currentStage) {
      const stageIndex = quest?.stages.findIndex(
        (s) => s.id === questProgress.currentStage,
      );
      if (stageIndex !== undefined && stageIndex >= 0) {
        setCurrentStage(stageIndex + 1);
      }
    }
  }, [quest, questProgress]);

  useEffect(() => {
    setStageStartTime(new Date());
  }, [currentStage]);

  if (!quest) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-bold mb-4">Quest Not Found</h2>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-all"
          >
            Return to Skill Tree
          </button>
        </div>
      </div>
    );
  }

  const getCurrentStageContent = () => {
    return (
      quest.stages.find((stage) => stage.order === currentStage) ||
      quest.stages[0]
    );
  };

  const toggleChallenge = (challengeId: string) => {
    onChallengeComplete(questId, challengeId);
  };

  const handleStageCompleteLocal = (stageId: string) => {
    handleStageComplete(stageId);
    onStageComplete(questId, stageId);
  };

  const handleInteractiveCompleteLocal = (elementId: string) => {
    onInteractiveComplete(elementId);
  };

  const completeStage = (stageId: string) => {
    handleStageCompleteLocal(stageId);

    // Auto-advance to next stage if available
    if (currentStage < quest.stages.length) {
      setCurrentStage(currentStage + 1);
    } else {
      // Quest complete
      onQuestComplete(questId);
    }
  };

  const canCompleteCurrentStage = () => {
    const currentStageData = getCurrentStageContent();
    if (!currentStageData) return false;

    // Check if challenge is required and completed
    if (currentStageData.challenge) {
      const completedChallenges =
        questProgress?.completedChallenges || new Set();
      const isChallengeComplete = completedChallenges.has(
        currentStageData.challenge.id,
      );
      if (!isChallengeComplete) return false;
    }

    // Check if interactive elements are completed
    if (currentStageData.content.interactive) {
      const requiredInteractives = currentStageData.content.interactive.length;
      const completedCount = currentStageData.content.interactive.filter((el) =>
        completedInteractives.has(el.id),
      ).length;
      if (completedCount < requiredInteractives) return false;
    }

    return true;
  };

  const progress = Math.round(
    (completedStages.length / quest.stages.length) * 100,
  );
  const currentStageData = getCurrentStageContent();
  const isQuestComplete = questProgress?.status === "completed";
  const completedChallenges = questProgress?.completedChallenges || new Set();
  const isChallengeComplete = currentStageData.challenge
    ? completedChallenges.has(currentStageData.challenge.id)
    : false;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {!questProgress && quest && (
        <div className="bg-blue-900 bg-opacity-50 border-b border-blue-500 px-6 py-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🎯</div>
              <div>
                <h3 className="font-bold text-blue-400">
                  Welcome to your first quest!
                </h3>
                <p className="text-sm text-gray-300">
                  Complete challenges and interactive elements to progress
                  through each stage. Your progress is automatically saved.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quest Header */}
      <div
        className="border-b border-gray-700 px-6 py-4"
        style={{
          background: quest.characterId
            ? `linear-gradient(135deg, ${quest.characterId === "producer" ? "#3b82f6" : "#8b5cf6"}10, ${quest.characterId === "producer" ? "#3b82f6" : "#8b5cf6"}20)`
            : "linear-gradient(135deg, #6366f110, #6366f120)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-700 rounded transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="text-4xl">{quest.icon}</div>
              <div>
                <h1 className="text-2xl font-bold">{quest.name}</h1>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  {quest.characterId && (
                    <div className="flex items-center gap-1">
                      <span className="text-lg">
                        {quest.characterId === "producer"
                          ? "🎼"
                          : quest.characterId === "sound-designer"
                            ? "🧙"
                            : quest.characterId === "vocalist"
                              ? "🎤"
                              : "🎚️"}
                      </span>
                      {quest.characterId === "producer"
                        ? "Producer (The Architect)"
                        : quest.characterId === "sound-designer"
                          ? "Sound Designer (The Alchemist)"
                          : quest.characterId === "vocalist"
                            ? "Vocalist (The Bard)"
                            : "DJ (The Trickster)"}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    {"⭐".repeat(quest.difficulty)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {quest.estimatedDuration} minutes
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4" />
                    {quest.skillsAwarded.reduce(
                      (total, award) => total + award.experiencePoints,
                      0,
                    )}{" "}
                    XP
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded transition-all flex items-center gap-2"
            >
              {sidebarOpen ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              Quest Journal
            </button>
          </div>

          <div
            className="italic text-gray-300 mb-4 border-l-2 pl-4"
            style={{ borderColor: "#6366f1" }}
          >
            "{quest.flavorText}"
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 bg-gray-700 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  backgroundColor: "#6366f1",
                }}
              />
            </div>
            <div className="text-sm font-medium">
              {progress}% Complete ({completedStages.length}/
              {quest.stages.length} stages)
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Stage Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center font-bold"
                style={{
                  backgroundColor: completedStages.includes(currentStageData.id)
                    ? "#10b981"
                    : "#6366f1",
                  color: "white",
                }}
              >
                {completedStages.includes(currentStageData.id)
                  ? "✓"
                  : currentStage}
              </div>
              <h2 className="text-xl font-bold">{currentStageData.title}</h2>
              <div className="text-sm text-gray-400 flex items-center gap-1">
                <Clock className="w-4 h-4" />({currentStageData.duration}{" "}
                minutes)
              </div>
            </div>

            {completedStages.includes(currentStageData.id) && (
              <div className="text-green-400 text-sm mb-2">
                ✅ Stage {currentStage} Complete: {currentStageData.title}!
              </div>
            )}
          </div>

          {/* Content */}
          <div className="mb-8">
            <QuestContent
              content={currentStageData.content}
              onInteractiveComplete={handleInteractiveCompleteLocal}
              completedInteractives={completedInteractives}
            />
          </div>

          {/* Challenge Section */}
          {currentStageData.challenge && (
            <div className="bg-gradient-to-r from-yellow-900 to-orange-900 bg-opacity-30 border border-yellow-500 rounded-lg p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="text-2xl">⚔️</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-yellow-400 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Stage Challenge
                  </h3>
                  <p className="text-gray-300 mb-3">
                    {currentStageData.challenge.description}
                  </p>

                  {currentStageData.challenge.hint && (
                    <div className="bg-gray-800 bg-opacity-50 rounded p-3 mb-4">
                      <div className="text-sm text-yellow-200">
                        💡 <strong>Hint:</strong>{" "}
                        {currentStageData.challenge.hint}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() =>
                      toggleChallenge(currentStageData.challenge!.id)
                    }
                    className={`flex items-center gap-2 px-4 py-2 rounded transition-all ${
                      isChallengeComplete
                        ? "bg-green-600 hover:bg-green-500"
                        : "bg-yellow-600 hover:bg-yellow-500"
                    }`}
                  >
                    {isChallengeComplete ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        Challenge Complete!
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4" />
                        Mark as Complete
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div>
              {currentStage > 1 && (
                <button
                  onClick={() => setCurrentStage(currentStage - 1)}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-all"
                >
                  ← Previous Stage
                </button>
              )}
            </div>

            <div>
              {currentStage < quest.stages.length ? (
                <button
                  onClick={() => completeStage(currentStageData.id)}
                  className={`px-6 py-2 text-white font-bold rounded transition-all flex items-center gap-2 ${
                    canCompleteCurrentStage()
                      ? "bg-blue-600 hover:bg-blue-500"
                      : "bg-gray-600 cursor-not-allowed opacity-50"
                  }`}
                  disabled={!canCompleteCurrentStage()}
                >
                  Complete Stage <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => completeStage(currentStageData.id)}
                  className={`px-6 py-2 text-white font-bold rounded transition-all flex items-center gap-2 ${
                    canCompleteCurrentStage()
                      ? "bg-green-600 hover:bg-green-500"
                      : "bg-gray-600 cursor-not-allowed opacity-50"
                  }`}
                  disabled={!canCompleteCurrentStage()}
                >
                  Complete Quest! <Trophy className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Completion Requirements */}
          {!canCompleteCurrentStage() && (
            <div className="mt-4 p-4 bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg">
              <h4 className="font-bold text-blue-400 mb-2">
                Complete these requirements to continue:
              </h4>
              <div className="space-y-1 text-sm">
                {currentStageData.challenge && !isChallengeComplete && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Circle className="w-4 h-4 text-yellow-400" />
                    Complete the stage challenge
                  </div>
                )}
                {currentStageData.content.interactive &&
                  currentStageData.content.interactive.some(
                    (el) => !completedInteractives.has(el.id),
                  ) && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Circle className="w-4 h-4 text-blue-400" />
                      Complete all interactive elements
                    </div>
                  )}
              </div>
            </div>
          )}

          {/* Quest Complete */}
          {isQuestComplete && (
            <div className="mt-8 bg-gradient-to-r from-green-900 to-emerald-900 bg-opacity-50 border border-green-500 rounded-lg p-6">
              <div className="text-center">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-2xl font-bold text-green-400 mb-4">
                  Quest Complete!
                </h3>
                <p className="text-gray-300 mb-4">
                  Congratulations! You've mastered {quest.name} and earned{" "}
                  {quest.skillsAwarded.reduce(
                    (total, award) => total + award.experiencePoints,
                    0,
                  )}{" "}
                  XP.
                </p>

                <div className="bg-gray-800 rounded p-4 mb-4">
                  <div className="text-sm text-gray-400 mb-2">
                    Share your victory:
                  </div>
                  <div className="text-sm text-white italic">
                    {quest.socialTemplate.completionMessage}{" "}
                    {quest.hashtags.join(" ")}
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => {
                      // Share progress functionality would go here
                      console.log("Sharing progress for quest:", quest.id);
                    }}
                    className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-all mr-4"
                  >
                    📱 Share Progress
                  </button>
                  <button
                    onClick={onBack}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all"
                  >
                    🗺️ Return to Skill Tree
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Quest Journal */}
        {sidebarOpen && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 p-4">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Book className="w-5 h-5" />
              Quest Journal
            </h3>

            {/* Quest Overview */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-gray-400 mb-2">
                QUEST PROGRESS
              </h4>
              <div className="space-y-2">
                {quest.stages.map((stage) => (
                  <div
                    key={stage.id}
                    className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-all ${
                      currentStage === stage.order
                        ? "bg-blue-600 bg-opacity-30"
                        : "hover:bg-gray-700"
                    }`}
                    onClick={() => setCurrentStage(stage.order)}
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                        completedStages.includes(stage.id)
                          ? "bg-green-500 text-white"
                          : currentStage === stage.order
                            ? "bg-blue-500 text-white"
                            : "bg-gray-600 text-gray-300"
                      }`}
                    >
                      {completedStages.includes(stage.id) ? "✓" : stage.order}
                    </div>
                    <div className="text-sm">{stage.title}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-gray-400 mb-2">
                PREREQUISITES
              </h4>
              <div className="space-y-1">
                {quest.prerequisiteQuests.map((prereq) => (
                  <div key={prereq} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-gray-300">{prereq}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Unlocks */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-gray-400 mb-2">UNLOCKS</h4>
              <div className="space-y-1">
                {quest.unlocksQuests.map((unlock) => (
                  <div key={unlock} className="flex items-center gap-2 text-sm">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-gray-300">{unlock}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-gray-400 mb-2">
                RESOURCES
              </h4>
              <div className="space-y-2">
                {quest.resources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {resource.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Hashtags */}
            <div>
              <h4 className="text-sm font-bold text-gray-400 mb-2">
                SHARE HASHTAGS
              </h4>
              <div className="flex flex-wrap gap-1">
                {quest.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-blue-600 bg-opacity-30 rounded text-xs text-blue-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function QuestTutorial(props: BitwigQuestTutorialProps) {
  const { questId, userProgress, ...otherProps } = props;

  return (
    <QuestProvider questId={questId} userProgress={userProgress}>
      <QuestTutorialInner {...otherProps} />
    </QuestProvider>
  );
}
