import type {
  UserProgress,
  QuestProgress,
  QuestId,
  CharacterId,
  QuestStatus,
  Achievement,
} from "./types";
import {
  getFoundationQuests,
  getCharacterQuests,
  getQuestById,
} from "./quest-data";

export class ProgressManager {
  private static instance: ProgressManager;
  private userProgress: UserProgress;
  private levelUpCallbacks: ((newLevel: number, xpGained: number) => void)[] =
    [];
  private achievementCallbacks: ((achievement: Achievement) => void)[] = [];

  private constructor() {
    this.userProgress = this.loadProgress();
  }

  static getInstance(): ProgressManager {
    if (!ProgressManager.instance) {
      ProgressManager.instance = new ProgressManager();
    }
    return ProgressManager.instance;
  }

  onLevelUp(callback: (newLevel: number, xpGained: number) => void): void {
    this.levelUpCallbacks.push(callback);
  }

  onAchievementUnlock(callback: (achievement: Achievement) => void): void {
    this.achievementCallbacks.push(callback);
  }

  offLevelUp(callback?: (newLevel: number, xpGained: number) => void): void {
    if (callback) {
      this.levelUpCallbacks = this.levelUpCallbacks.filter(
        (cb) => cb !== callback,
      );
    } else {
      this.levelUpCallbacks = [];
    }
  }

  offAchievementUnlock(callback?: (achievement: Achievement) => void): void {
    if (callback) {
      this.achievementCallbacks = this.achievementCallbacks.filter(
        (cb) => cb !== callback,
      );
    } else {
      this.achievementCallbacks = [];
    }
  }

  private loadProgress(): UserProgress {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("bitwig-quest-progress");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Convert Set objects back from arrays
        Object.values(parsed.quests).forEach((quest: any) => {
          quest.completedStages = new Set(quest.completedStages);
          quest.completedChallenges = new Set(quest.completedChallenges);
        });
        return parsed;
      }
    }

    // Default progress
    return {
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
  }

  private saveProgress(): void {
    if (typeof window !== "undefined") {
      // Convert Set objects to arrays for JSON serialization
      const toSave = {
        ...this.userProgress,
        quests: Object.fromEntries(
          Object.entries(this.userProgress.quests).map(([id, quest]) => [
            id,
            {
              ...quest,
              completedStages: Array.from(quest.completedStages),
              completedChallenges: Array.from(quest.completedChallenges),
            },
          ]),
        ),
      };
      localStorage.setItem("bitwig-quest-progress", JSON.stringify(toSave));
    }
  }

  private calculateLevel(xp: number): number {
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
    return level;
  }

  private checkAndUnlockAchievements(): void {
    const newAchievements: Achievement[] = [];

    // Foundation achievements
    const foundationProgress = this.getFoundationProgress();
    if (
      foundationProgress >= 100 &&
      !this.hasAchievement("foundation-master")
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
    const completedQuests = Object.values(this.userProgress.quests).filter(
      (q) => q.status === "completed",
    ).length;
    if (completedQuests >= 1 && !this.hasAchievement("first-steps")) {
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
      this.userProgress.totalXP >= 500 &&
      !this.hasAchievement("xp-collector")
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
      this.userProgress.selectedCharacter &&
      !this.hasAchievement("path-chosen")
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

    // Add new achievements and trigger callbacks
    newAchievements.forEach((achievement) => {
      this.userProgress.achievements.push(achievement);
      this.achievementCallbacks.forEach((callback) => callback(achievement));
    });
  }

  private hasAchievement(achievementId: string): boolean {
    return this.userProgress.achievements.some((a) => a.id === achievementId);
  }

  getProgress(): UserProgress {
    return this.userProgress;
  }

  getQuestProgress(questId: QuestId): QuestProgress | undefined {
    return this.userProgress.quests[questId];
  }

  getQuestStatus(questId: QuestId): QuestStatus {
    const progress = this.userProgress.quests[questId];
    if (!progress) {
      // Check if prerequisites are met
      const quest = getQuestById(questId);
      if (!quest) return "locked";

      const prereqsMet = quest.prerequisiteQuests.every(
        (prereqId: QuestId) =>
          this.userProgress.quests[prereqId]?.status === "completed",
      );

      return prereqsMet ? "available" : "locked";
    }

    return progress.status;
  }

  startQuest(questId: QuestId): void {
    if (this.getQuestStatus(questId) !== "available") return;

    this.userProgress.quests[questId] = {
      questId,
      status: "in-progress",
      completedStages: new Set(),
      completedChallenges: new Set(),
      startedAt: new Date(),
      timeSpent: 0,
      skillXPEarned: {},
    };

    this.saveProgress();
  }

  completeStage(questId: QuestId, stageId: string): void {
    const progress = this.userProgress.quests[questId];
    if (!progress) return;

    progress.completedStages.add(stageId);

    // Check if quest is complete
    const quest = getQuestById(questId);
    if (quest && progress.completedStages.size === quest.stages.length) {
      this.completeQuest(questId);
    }

    this.saveProgress();
  }

  completeChallenge(questId: QuestId, challengeId: string): void {
    const progress = this.userProgress.quests[questId];
    if (!progress) return;

    progress.completedChallenges.add(challengeId);
    this.saveProgress();
  }

  completeQuest(questId: QuestId): void {
    const progress = this.userProgress.quests[questId];
    if (!progress) return;

    progress.status = "completed";
    progress.completedAt = new Date();

    // Add XP and check for level up
    const quest = getQuestById(questId);
    if (quest) {
      const oldLevel = this.calculateLevel(this.userProgress.totalXP);
      const totalXP = quest.skillsAwarded.reduce(
        (sum, award) => sum + award.experiencePoints,
        0,
      );
      this.userProgress.totalXP += totalXP;

      // Add skill XP
      quest.skillsAwarded.forEach((award) => {
        if (!this.userProgress.skills[award.skillId]) {
          this.userProgress.skills[award.skillId] = {
            skillId: award.skillId,
            currentLevel: 1,
            currentXP: 0,
            totalXP: 0,
            status: "learning",
            xpHistory: [],
            milestones: [],
            practiceTime: 0,
          };
        }
        this.userProgress.skills[award.skillId].totalXP +=
          award.experiencePoints;
        this.userProgress.skills[award.skillId].currentXP +=
          award.experiencePoints;
        this.userProgress.skills[award.skillId].xpHistory.push({
          date: new Date(),
          amount: award.experiencePoints,
          source: questId,
          description: `Completed quest: ${quest.name}`,
        });
      });

      const newLevel = this.calculateLevel(this.userProgress.totalXP);
      if (newLevel > oldLevel) {
        this.levelUpCallbacks.forEach((callback) =>
          callback(newLevel, totalXP),
        );
      }
    }

    // Update character progress
    if (this.userProgress.selectedCharacter) {
      this.updateCharacterProgress(this.userProgress.selectedCharacter);
    }

    this.checkAndUnlockAchievements();

    this.saveProgress();
  }

  selectCharacter(characterId: CharacterId): void {
    this.userProgress.selectedCharacter = characterId;
    this.checkAndUnlockAchievements();
    this.saveProgress();
  }

  canSelectCharacter(): boolean {
    return this.getFoundationProgress() >= 60;
  }

  private getFoundationProgress(): number {
    const foundationQuests = getFoundationQuests();
    const completedFoundation = foundationQuests.filter(
      (quest) => this.userProgress.quests[quest.id]?.status === "completed",
    ).length;
    return foundationQuests.length > 0
      ? Math.round((completedFoundation / foundationQuests.length) * 100)
      : 0;
  }

  private updateCharacterProgress(characterId: CharacterId): void {
    const charQuests = getCharacterQuests(characterId);
    const completedQuests = charQuests.filter(
      (quest) => this.userProgress.quests[quest.id]?.status === "completed",
    ).length;

    // Calculate average skill levels for this character
    const relevantSkills = Object.values(this.userProgress.skills);

    const avgSkillLevel =
      relevantSkills.length > 0
        ? relevantSkills.reduce((sum, skill) => sum + skill.currentLevel, 0) /
          relevantSkills.length
        : 0;

    this.userProgress.characterProgress[characterId] = {
      characterId,
      coreSkillsLevel: avgSkillLevel,
      totalSkillsLevel: avgSkillLevel,
      milestones:
        this.userProgress.characterProgress[characterId]?.milestones || [],
      specializationScore:
        charQuests.length > 0
          ? Math.round((completedQuests / charQuests.length) * 100)
          : 0,
      titleHistory:
        this.userProgress.characterProgress[characterId]?.titleHistory || [],
    };
  }

  shareProgress(questId: QuestId): void {
    this.checkAndUnlockAchievements();
    this.saveProgress();
  }

  // Initialize with some demo progress for testing
  initializeDemoProgress(): void {
    // Complete first two foundation quests
    this.userProgress.quests["linux-audio-setup"] = {
      questId: "linux-audio-setup",
      status: "completed",
      completedStages: new Set(["audio-drivers-comparison", "pipewire-setup"]),
      completedChallenges: new Set([
        "driver-identification",
        "pipewire-configuration",
      ]),
      startedAt: new Date(Date.now() - 86400000), // 1 day ago
      completedAt: new Date(Date.now() - 43200000), // 12 hours ago
      timeSpent: 90,
      skillXPEarned: {},
    };

    this.userProgress.quests["interface-navigation"] = {
      questId: "interface-navigation",
      status: "completed",
      completedStages: new Set(["overview", "panel-system"]),
      completedChallenges: new Set(["navigation-speed-test"]),
      startedAt: new Date(Date.now() - 43200000),
      completedAt: new Date(Date.now() - 21600000), // 6 hours ago
      timeSpent: 45,
      skillXPEarned: {},
    };

    this.userProgress.totalXP = 300; // 200 + 100
    this.checkAndUnlockAchievements();
    this.saveProgress();
  }
}
