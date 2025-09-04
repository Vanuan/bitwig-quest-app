"use client";

import React from "react";
import {
  CheckCircle,
  Circle,
  Clock,
  Lock,
  Download,
  ExternalLink,
  Book,
  MessageSquare,
  Trophy,
  ChevronRight,
  Star,
  Zap,
} from "lucide-react";
import { QuestId, UserProgress, Quest, QuestStage, QuestResource } from "@/lib/types";
import { characters } from "@/lib/quest-data";
import { useQuestState } from "@/src/hooks/useQuestState";

export type QuestDisplayMode = "card" | "node" | "detailed" | "compact";

interface QuestDisplayProps {
  mode: QuestDisplayMode;
  questId: QuestId;
  userProgress: UserProgress;
  onQuestSelect?: (questId: QuestId) => void;
  onStageComplete?: (questId: QuestId, stageId: string) => void;
  onViewSkills?: () => void;
  className?: string;
  isSelected?: boolean;
  isCrossPath?: boolean;
}

export function QuestDisplay({
  mode,
  questId,
  userProgress,
  onQuestSelect,
  onStageComplete,
  onViewSkills,
  className = "",
  isSelected = false,
  isCrossPath = false,
}: QuestDisplayProps) {
  const {
    quest,
    status,
    completedStages,
    progressMetrics,
    canStart,
    handleStageComplete,
    handleQuestStart
  } = useQuestState(questId);

  if (!quest) {
    return <div className="text-gray-500">Quest not found</div>;
  }

  const handleStageCompleteLocal = (stageId: string) => {
    handleStageComplete(stageId);
    onStageComplete?.(questId, stageId);
  };

  const handleQuestSelectLocal = () => {
    if (status !== "locked") {
      onQuestSelect?.(questId);
    }
  };

  const renderStages = (stages: QuestStage[], showActions: boolean = true) => (
    <div className="space-y-2">
      {stages.map((stage) => {
        const isComplete = completedStages.includes(stage.id);
        return (
          <div
            key={stage.id}
            className="flex items-center justify-between bg-gray-700 rounded-lg p-3"
          >
            <div>
              <div className="flex items-center gap-2">
                {isComplete ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-500" />
                )}
                <span className="font-semibold text-gray-200">{stage.title}</span>
              </div>
              <p className="text-sm text-gray-400">{stage.duration} minutes</p>
            </div>
            {showActions && (
              <button
                onClick={() => handleStageCompleteLocal(stage.id)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all"
              >
                {isComplete ? "Completed" : "Mark Complete"}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderResources = (resources?: QuestResource[]) => (
    <div>
      <h3 className="text-lg font-bold text-gray-300 mb-2">Resources</h3>
      {resources && resources.length > 0 ? (
        <ul className="space-y-2">
          {resources.map((resource, index) => (
            <li key={index} className="flex items-center gap-2">
              {resource.type === "external-link" && (
                <ExternalLink className="w-4 h-4 text-blue-400" />
              )}
              {resource.type === "download" && (
                <Download className="w-4 h-4 text-green-400" />
              )}
              {resource.type === "reference" && (
                <Book className="w-4 h-4 text-yellow-400" />
              )}
              {resource.type === "community" && (
                <MessageSquare className="w-4 h-4 text-purple-400" />
              )}
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:underline"
              >
                {resource.title}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-400">No resources available for this quest.</p>
      )}
    </div>
  );

  switch (mode) {
    case "card":
      return (
        <div className={`bg-gray-800 rounded-xl p-6 border border-gray-600 ${className}`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">{quest.name}</h2>
              <p className="text-gray-400">{quest.description}</p>
            </div>
            <div className="text-4xl">{quest.icon}</div>
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-300 mb-2">Stages</h3>
            {renderStages(quest.stages)}
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-300 mb-2">Prerequisites</h3>
            {quest.prerequisiteQuests && quest.prerequisiteQuests.length > 0 ? (
              <ul className="list-disc list-inside text-sm text-gray-400">
                {quest.prerequisiteQuests.map((prereqId) => (
                  <li key={prereqId}>{prereqId}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400">None</p>
            )}
          </div>

          {renderResources(quest.resources)}
        </div>
      );

    case "node":
      return (
        <div
          className={`relative flex items-start gap-6 p-6 rounded-xl border-2 transition-all cursor-pointer ${
            isSelected
              ? "border-blue-500 bg-blue-900 bg-opacity-20"
              : status === "locked"
                ? "border-gray-700 bg-gray-800 opacity-60"
                : "border-gray-600 bg-gray-800 hover:border-gray-500"
          } ${isCrossPath ? "border-l-4" : ""} ${className}`}
          style={
            isCrossPath && quest.characterId
              ? { borderLeftColor: characters[quest.characterId].color }
              : {}
          }
          onClick={handleQuestSelectLocal}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
              status === "locked" ? "bg-gray-600" : "bg-blue-600"
            }`}
          >
            {quest.icon}
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold">{quest.name}</h3>
                  {isCrossPath && quest.characterId && (
                    <span
                      className="px-2 py-1 rounded text-xs"
                      style={{
                        backgroundColor: quest.characterId
                          ? `${characters[quest.characterId].color}20`
                          : "#ffffff20",
                        color: quest.characterId
                          ? characters[quest.characterId].color
                          : "#ffffff",
                        border: quest.characterId
                          ? `1px solid ${characters[quest.characterId].color}40`
                          : "1px solid #ffffff40",
                      }}
                    >
                      {quest.characterId
                        ? characters[quest.characterId].name
                        : "Foundation"}
                    </span>
                  )}
                </div>
                <p className="text-gray-400 mb-2">{quest.description}</p>
                {quest.flavorText && (
                  <p
                    className="text-sm italic text-gray-500 border-l-2 pl-3 mb-2"
                    style={{
                      borderColor: quest.characterId
                        ? characters[quest.characterId].color
                        : "#ffffff",
                    }}
                  >
                    "{quest.flavorText}"
                  </p>
                )}
              </div>

              <div className="text-right text-sm">
                <div className="flex items-center gap-1 text-gray-400 mb-1">
                  <Clock className="w-4 h-4" />
                  {quest.estimatedDuration}m
                </div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Trophy className="w-4 h-4" />
                  {quest.skillsAwarded.reduce(
                    (total, award) => total + award.experiencePoints,
                    0,
                  )}{" "}
                  XP
                </div>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-300 mb-2">
                Skills Developed:
              </h4>
              <div className="flex flex-wrap gap-2">
                <div className="px-3 py-1 rounded-full text-xs flex items-center gap-1 bg-yellow-600 bg-opacity-30 border border-yellow-500 text-yellow-200">
                  <span>{quest.icon}</span>
                  <span>{quest.name}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-400">
                {quest.prerequisiteQuests?.length > 0 && (
                  <span>Prerequisites: {quest.prerequisiteQuests.join(", ")}</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {onViewSkills && (
                  <button
                    className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewSkills();
                    }}
                  >
                    View Skills
                  </button>
                )}

                {status === "available" && (
                  <button
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded font-medium flex items-center gap-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuestSelectLocal();
                    }}
                  >
                    Start Quest
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
                {status === "locked" && (
                  <div className="text-sm text-gray-500">Prerequisites required</div>
                )}
              </div>
            </div>
          </div>
        </div>
      );

    case "detailed":
      return (
        <div className={`bg-gray-800 rounded-xl p-8 border border-gray-600 ${className}`}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <div className="text-5xl">{quest.icon}</div>
                <div>
                  <h1 className="text-3xl font-bold text-white">{quest.name}</h1>
                  <p className="text-gray-400 text-lg">{quest.description}</p>
                </div>
              </div>
              {quest.flavorText && (
                <p className="text-gray-500 italic border-l-4 border-blue-500 pl-4 mt-4">
                  "{quest.flavorText}"
                </p>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-2">Progress</div>
              <div className="text-2xl font-bold text-blue-400">
                {progressMetrics.progressPercentage}%
              </div>
              <div className="text-xs text-gray-500">
                {completedStages.length} / {progressMetrics.totalStages} stages
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Quest Stages</h3>
            {renderStages(quest.stages)}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-bold text-gray-300 mb-2">Prerequisites</h3>
              {quest.prerequisiteQuests && quest.prerequisiteQuests.length > 0 ? (
                <ul className="list-disc list-inside text-sm text-gray-400">
                  {quest.prerequisiteQuests.map((prereqId) => (
                    <li key={prereqId}>{prereqId}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-400">None</p>
              )}
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-300 mb-2">Skills Awarded</h3>
              <div className="space-y-1">
                {quest.skillsAwarded.map((award, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{award.skillId}</span>
                    <span className="text-yellow-400">{award.experiencePoints} XP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            {renderResources(quest.resources)}
          </div>
        </div>
      );

    case "compact":
      return (
        <div
          className={`flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer ${
            status === "locked"
              ? "border-gray-700 bg-gray-800 opacity-60"
              : "border-gray-600 bg-gray-800 hover:border-gray-500"
          } ${className}`}
          onClick={handleQuestSelectLocal}
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
              status === "locked" ? "bg-gray-600" : "bg-blue-600"
            }`}
          >
            {quest.icon}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-white">{quest.name}</h4>
            <p className="text-sm text-gray-400">{quest.description}</p>
          </div>
          <div className="text-right text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {quest.estimatedDuration}m
            </div>
            <div className="flex items-center gap-1 text-yellow-400">
              <Trophy className="w-3 h-3" />
              {quest.skillsAwarded.reduce((total, award) => total + award.experiencePoints, 0)} XP
            </div>
          </div>
          {status === "available" && canStart && (
            <ChevronRight className="w-5 h-5 text-gray-400" />
          )}
          {status === "completed" && (
            <CheckCircle className="w-5 h-5 text-green-400" />
          )}
          {status === "locked" && (
            <Lock className="w-5 h-5 text-gray-500" />
          )}
        </div>
      );

    default:
      return (
        <div className="text-red-500">
          Unknown display mode: {mode}
        </div>
      );
  }
}
