import type {
  UserProgress,
  QuestProgress,
  QuestId,
  CharacterId,
  SkillId,
  Achievement,
  Quest,
  CharacterProgress,
} from "@/lib/types";

// Main app views
export type MainAppView =
  | "journey"
  | "quest-tutorial"
  | "dashboard"
  | "skill-map";

// Notification states
export interface LevelUpNotification {
  visible: boolean;
  level: number;
  xp: number;
}

export interface AchievementNotification {
  visible: boolean;
  achievement: Achievement | null;
}

export interface SocialShareState {
  visible: boolean;
  quest?: Quest;
  achievement?: string;
}

// Store action types
export interface ProgressActions {
  // User Progress
  updateUserProgress: (updates: Partial<UserProgress>) => void;
  awardXP: (amount: number) => void;
  calculateLevel: (xp?: number) => { level: number; progress: number };

  // Skills
  updateSkill: (skillId: SkillId, xp: number) => void;

  // Persistence
  loadProgress: () => void;
  saveProgress: () => void;
  initializeDemoProgress: () => void;
}

export interface QuestActions {
  // Quest Management
  startQuest: (questId: QuestId) => void;
  completeStage: (questId: QuestId, stageId: string) => void;
  completeChallenge: (questId: QuestId, challengeId: string) => void;
  completeQuest: (questId: QuestId) => void;

  // Quest Status
  getQuestStatus: (
    questId: QuestId,
  ) => "available" | "locked" | "in-progress" | "completed";
  getAvailableQuests: () => QuestId[];
}

export interface CharacterActions {
  // Character Selection
  selectCharacter: (characterId: CharacterId) => void;
  canSelectCharacter: () => boolean;

  // Character Progress
  updateCharacterProgress: (characterId: CharacterId) => void;
  getCharacterStats: (characterId: CharacterId) => CharacterProgress;
}

export interface UIActions {
  // Navigation
  setView: (view: MainAppView, questId?: QuestId) => void;

  // Notifications
  showLevelUp: (level: number, xp: number) => void;
  showAchievement: (achievement: Achievement) => void;
  dismissNotification: (type: "levelUp" | "achievement") => void;

  // Modals
  openCharacterSelectionModal: () => void;
  closeCharacterSelectionModal: () => void;

  // Social
  openSharePanel: (data: { quest?: Quest; achievement?: string }) => void;
  closeSharePanel: () => void;
}

export interface AchievementActions {
  // Achievements
  unlockAchievement: (achievement: Achievement) => void;
  checkAndUnlockAchievements: () => void;
  hasAchievement: (achievementId: string) => boolean;
}

// Combined store state
export interface AppStore
  extends ProgressActions,
    QuestActions,
    CharacterActions,
    UIActions,
    AchievementActions {
  // Core State
  user: UserProgress;

  // UI State
  currentView: MainAppView;
  selectedQuest: QuestId | null;
  showCharacterSelectionModal: boolean;

  // Quest State
  availableQuests: QuestId[];
  questProgress: Record<QuestId, QuestProgress>;

  // Character State
  selectedCharacter: CharacterId | null;
  characterProgress: Record<CharacterId, CharacterProgress>;

  // Notification State
  levelUpNotification: LevelUpNotification;
  achievementNotification: AchievementNotification;
  socialShare: SocialShareState;

  // Meta State
  isInitialized: boolean;
  isLoading: boolean;
}

// Store slice interfaces for better organization
export interface ProgressSlice {
  user: UserProgress;
  isInitialized: boolean;
  isLoading: boolean;
}

export interface QuestSlice {
  selectedQuest: QuestId | null;
  availableQuests: QuestId[];
  questProgress: Record<QuestId, QuestProgress>;
}

export interface CharacterSlice {
  selectedCharacter: CharacterId | null;
  characterProgress: Record<CharacterId, CharacterProgress>;
}

export interface UISlice {
  currentView: MainAppView;
  showCharacterSelectionModal: boolean;
  levelUpNotification: LevelUpNotification;
  achievementNotification: AchievementNotification;
  socialShare: SocialShareState;
}
