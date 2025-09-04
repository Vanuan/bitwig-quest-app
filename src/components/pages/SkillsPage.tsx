"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Circle, Lock, Star, Trophy } from "lucide-react";
import {
  useUserProgress,
  useUIActions,
  useCharacterSelection,
} from "@/src/stores/hooks";
import { PageLayout } from "../layout";
import { characters, skills } from "@/lib/quest-data";
import type { CharacterId, SkillId, UserProgress, Skill } from "@/lib/types";

export const SkillsPage = () => {
  const router = useRouter();
  const userProgress = useUserProgress();
  const { openCharacterSelectionModal } = useUIActions();
  const { handleCharacterSelect } = useCharacterSelection();

  const [selectedCharacter, setSelectedCharacter] =
    useState<CharacterId | null>(userProgress.selectedCharacter || null);
  const [selectedSkill, setSelectedSkill] = useState<SkillId | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const handleSkillSelect = (skillId: SkillId) => {
    setSelectedSkill(skillId);
    setInspectorOpen(true);
    console.log("Selected skill:", skillId);
  };

  const handleCharacterSelectLocal = (characterId: CharacterId) => {
    setSelectedCharacter(characterId);
    setSelectedSkill(null);
    handleCharacterSelect(characterId);
  };

  // Get skills relevant to a character
  const getCharacterSkills = (characterId: CharacterId): Skill[] => {
    return Object.values(skills).filter((skill) =>
      skill.relevantCharacters.includes(characterId),
    );
  };

  // Get skill progress for a skill
  const getSkillProgress = (skillId: SkillId) => {
    return (
      userProgress.skills[skillId] || {
        skillId,
        currentLevel: 0,
        currentXP: 0,
        totalXP: 0,
        status: "locked" as const,
        xpHistory: [],
        milestones: [],
        practiceTime: 0,
      }
    );
  };

  // Check if a skill is unlocked
  const isSkillUnlocked = (skill: Skill): boolean => {
    return skill.prerequisites.every((prereq) => {
      const progress = getSkillProgress(prereq.skillId);
      return progress.currentLevel >= prereq.minimumLevel;
    });
  };

  const getSkillStatusColor = (skill: Skill) => {
    const progress = getSkillProgress(skill.id);
    if (!isSkillUnlocked(skill)) return "rgb(75, 85, 99)"; // gray-600
    if (progress.currentLevel >= skill.maxLevel) return "rgb(34, 197, 94)"; // green-500
    if (progress.currentLevel > 0) return "rgb(59, 130, 246)"; // blue-500
    return "rgb(156, 163, 175)"; // gray-400
  };

  return (
    <PageLayout>
      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)]">
        {/* Character Selection Sidebar */}
        <div className="w-full lg:w-80 bg-gray-800 border border-gray-700 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Choose Your Path
          </h2>

          <div className="space-y-4">
            {Object.values(characters).map((character) => (
              <div
                key={character.id}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                  selectedCharacter === character.id
                    ? "ring-2 ring-opacity-50 scale-105"
                    : "hover:scale-105"
                }`}
                style={{
                  backgroundColor: character.color + "20",
                  borderColor: character.color,
                }}
                onClick={() => handleCharacterSelectLocal(character.id)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="text-3xl p-2 rounded-full"
                    style={{ backgroundColor: character.color + "30" }}
                  >
                    {character.emoji}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{ color: character.color }}
                    >
                      {character.name}
                    </h3>
                    <p className="text-sm text-gray-400">{character.title}</p>
                  </div>
                </div>

                {selectedCharacter === character.id && (
                  <div className="mt-3 pt-3 border-t border-gray-600">
                    <p className="text-sm text-gray-300 italic">
                      "{character.philosophy}"
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Signature: {character.signatureAbility}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="flex-1 overflow-auto">
          {selectedCharacter ? (
            <div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  <span className="text-2xl">
                    {characters[selectedCharacter].emoji}
                  </span>
                  {characters[selectedCharacter].name} Skills
                </h3>
                <p className="text-gray-400">
                  Develop expertise in your chosen specialization
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {getCharacterSkills(selectedCharacter).map((skill) => {
                  const progress = getSkillProgress(skill.id);
                  const isUnlocked = isSkillUnlocked(skill);
                  const isMastered = progress.currentLevel >= skill.maxLevel;

                  return (
                    <div
                      key={skill.id}
                      className={`p-4 bg-gray-800 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                        selectedSkill === skill.id ? "ring-2 ring-blue-400" : ""
                      }`}
                      style={{
                        borderColor: getSkillStatusColor(skill),
                        opacity: isUnlocked ? 1 : 0.6,
                      }}
                      onClick={() => isUnlocked && handleSkillSelect(skill.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="text-2xl p-2 rounded-lg"
                            style={{
                              backgroundColor:
                                getSkillStatusColor(skill) + "30",
                            }}
                          >
                            {skill.icon}
                          </div>
                          <div>
                            <h4 className="font-bold text-white">
                              {skill.name}
                            </h4>
                            <div className="flex items-center gap-1">
                              {isMastered ? (
                                <Trophy className="w-4 h-4 text-yellow-400" />
                              ) : isUnlocked ? (
                                progress.currentLevel > 0 ? (
                                  <Star className="w-4 h-4 text-blue-400" />
                                ) : (
                                  <Circle className="w-4 h-4 text-gray-400" />
                                )
                              ) : (
                                <Lock className="w-4 h-4 text-gray-500" />
                              )}
                              <span className="text-sm text-gray-400">
                                Level {progress.currentLevel}/{skill.maxLevel}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-300 mb-3">
                        {skill.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                        <div
                          className="h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${(progress.currentLevel / skill.maxLevel) * 100}%`,
                            backgroundColor: getSkillStatusColor(skill),
                          }}
                        />
                      </div>

                      <div className="flex justify-between text-xs text-gray-400">
                        <span>XP: {progress.totalXP}</span>
                        <span>
                          Time: {Math.round(progress.practiceTime / 60)}h
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-2">
                  Choose Your Character
                </h3>
                <p className="text-gray-400">
                  Select a character from the sidebar to view their skill tree
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Skill Inspector Modal */}
      {inspectorOpen && selectedSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-auto">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold">Skill Details</h3>
              <button
                onClick={() => setInspectorOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {(() => {
              const skill = skills[selectedSkill];
              const progress = getSkillProgress(selectedSkill);
              const isUnlocked = isSkillUnlocked(skill);

              return (
                <div className="space-y-6">
                  {/* Header */}
                  <div className="text-center">
                    <div
                      className="text-4xl p-4 rounded-xl inline-block mb-3"
                      style={{
                        backgroundColor: getSkillStatusColor(skill) + "30",
                      }}
                    >
                      {skill.icon}
                    </div>
                    <h4 className="text-xl font-bold">{skill.name}</h4>
                    <p className="text-gray-400">{skill.description}</p>
                  </div>

                  {/* Progress */}
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span>Progress</span>
                      <span>
                        Level {progress.currentLevel}/{skill.maxLevel}
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all duration-500"
                        style={{
                          width: `${(progress.currentLevel / skill.maxLevel) * 100}%`,
                          backgroundColor: getSkillStatusColor(skill),
                        }}
                      />
                    </div>
                  </div>

                  {/* Prerequisites */}
                  {skill.prerequisites.length > 0 && (
                    <div>
                      <h5 className="font-bold mb-2">Prerequisites</h5>
                      <div className="space-y-2">
                        {skill.prerequisites.map((prereq) => {
                          const prereqProgress = getSkillProgress(
                            prereq.skillId,
                          );
                          const prereqSkill = skills[prereq.skillId];
                          const isMet =
                            prereqProgress.currentLevel >= prereq.minimumLevel;

                          return (
                            <div
                              key={prereq.skillId}
                              className={`flex items-center gap-2 text-sm p-2 rounded ${
                                isMet ? "bg-green-900/20" : "bg-red-900/20"
                              }`}
                            >
                              {isMet ? (
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              ) : (
                                <Circle className="w-4 h-4 text-red-400" />
                              )}
                              <span>
                                {prereqSkill.name} (Level {prereq.minimumLevel}
                                +)
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Character Relevance */}
                  <div>
                    <h5 className="font-bold mb-2">Relevant Characters</h5>
                    <div className="flex flex-wrap gap-2">
                      {skill.relevantCharacters.map((charId) => {
                        const char = characters[charId];
                        const isPrimary = skill.primaryCharacter === charId;

                        return (
                          <div
                            key={charId}
                            className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                              isPrimary
                                ? "bg-yellow-900/20 text-yellow-400"
                                : "bg-gray-700"
                            }`}
                          >
                            <span>{char.emoji}</span>
                            <span>{char.name}</span>
                            {isPrimary && <Star className="w-3 h-3" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </PageLayout>
  );
};
