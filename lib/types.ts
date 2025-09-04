// ============================================================================
// BITWIG SKILL TREE - JSON SCHEMA & TYPESCRIPT INTERFACES
// ============================================================================

// Core Types
export type QuestId = string;
export type SkillId = string;
export type CharacterId = "sound-designer" | "vocalist" | "dj" | "producer";
export type QuestStatus = "locked" | "available" | "in-progress" | "completed";
export type SkillStatus = "locked" | "available" | "learning" | "mastered";
export type QuestCategory =
  | "foundation"
  | "character-path"
  | "advanced"
  | "community";
export type SkillCategory =
  | "technical"
  | "creative"
  | "workflow"
  | "performance";
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type StageId = string;

// ============================================================================
// SKILL DEFINITIONS (Atomic Learning Units)
// ============================================================================

export interface Skill {
  // Identity
  id: SkillId;
  name: string;
  shortName?: string; // for UI space constraints
  category: SkillCategory;

  // Visual & Thematic
  icon: string;
  color?: string;
  description: string;

  // Character Association (can belong to multiple paths)
  relevantCharacters: CharacterId[];
  primaryCharacter?: CharacterId; // main specialization

  // Skill Progression
  levels: SkillLevel[];
  maxLevel: number;

  // Dependencies (other skills needed)
  prerequisites: SkillPrerequisite[];

  // What this skill enables
  unlocks: SkillId[]; // other skills this skill unlocks
  enablesQuests: QuestId[]; // quests that require this skill

  // Learning Resources
  description_detailed: string;
  practiceIdeas: string[];
  realWorldApplications: string[];
}

export interface SkillLevel {
  level: number;
  name: string; // e.g., "Novice", "Apprentice", "Expert"
  description: string;
  requirements: SkillLevelRequirement;
  rewards: SkillLevelReward;
}

export interface SkillLevelRequirement {
  // XP needed to reach this level
  experiencePoints: number;

  // Specific quest completions required
  requiredQuests?: QuestId[];

  // Practical demonstrations
  practicalRequirements?: string[];
}

export interface SkillLevelReward {
  // What unlocks at this level
  unlocksSkills?: SkillId[];
  unlocksQuests?: QuestId[];

  // Achievements and recognition
  title?: string; // "Grid Initiate", "Vocal Virtuoso"
  badge?: string;

  // Social media templates
  shareTemplate?: string;
}

export interface SkillPrerequisite {
  skillId: SkillId;
  minimumLevel: number;
  required: boolean; // false = recommended but not required
}

// ============================================================================
// QUEST DEFINITIONS (Learning Experiences)
// ============================================================================

export interface Quest {
  // Basic Info
  id: QuestId;
  name: string;
  subtitle?: string;
  category: QuestCategory;
  characterId?: CharacterId; // null for foundation quests

  // Metadata
  icon: string;
  difficulty: DifficultyLevel;
  estimatedDuration: number; // minutes

  // Narrative Elements
  flavorText: string;
  description: string;

  // Skills Impact (Multiple skills can be affected)
  skillsAwarded: SkillAward[]; // XP given to various skills
  skillsRequired: SkillPrerequisite[]; // skills needed to start

  // Traditional Dependencies (other quests)
  prerequisiteQuests: QuestId[];
  unlocksQuests: QuestId[];

  // Learning Content
  stages: QuestStage[];

  // Assessment
  finalChallenge?: QuestChallenge;

  // Social & Community
  hashtags: string[];
  socialTemplate: {
    completionMessage: string;
    progressMessage: string;
  };

  // Resources
  resources: QuestResource[];

  // Metadata for organization
  tags: string[]; // for filtering and discovery
  estimatedRepeatability: "one-time" | "repeatable" | "practice-recommended";

  // Status tracking (computed at runtime, not part of static data)
  status?: QuestStatus;
  progress?: QuestProgress;
}

export interface SkillAward {
  skillId: SkillId;
  experiencePoints: number;

  // Conditional awards based on performance
  bonusConditions?: {
    condition: string; // description of bonus condition
    bonusXP: number;
  }[];
}

export interface QuestStage {
  id: StageId;
  title: string;
  duration: number; // minutes
  order: number;

  // Content
  content: QuestContent;

  // Interactive elements
  challenge?: QuestChallenge;

  // Completion requirements
  completionCriteria: CompletionCriteria;
}

export interface QuestContent {
  type: "text" | "video" | "interactive" | "mixed";

  // Text content
  text?: string; // markdown supported

  // Media content
  media?: MediaAsset[];

  // Interactive elements
  interactive?: InteractiveElement[];

  // Code examples or configurations
  codeBlocks?: CodeBlock[];
}

export interface MediaAsset {
  type: "image" | "video" | "audio";
  url: string;
  alt?: string;
  caption?: string;
  placeholder?: string; // for development/skeleton
}

export interface InteractiveElement {
  type: "checklist" | "quiz" | "simulator" | "file-upload";
  id: string;
  config: Record<string, any>; // flexible config based on type
}

export interface CodeBlock {
  language: string;
  code: string;
  caption?: string;
  filename?: string;
}

export interface QuestChallenge {
  id: string;
  title: string;
  description: string;
  hint?: string;
  type: "practice" | "creation" | "analysis" | "performance";

  // Validation (self-reported for now)
  completionPrompt: string;

  // Optional file submission
  allowsFileUpload?: boolean;
  acceptedFileTypes?: string[];
}

export interface CompletionCriteria {
  type: "automatic" | "self-reported" | "challenge-based";
  requiredActions: string[]; // descriptions of what user must do
}

export interface QuestResource {
  type: "external-link" | "download" | "reference" | "community";
  title: string;
  url: string;
  description?: string;
  icon?: string;
}

// ============================================================================
// CHARACTER DEFINITIONS (with skill-based unlock requirements)
// ============================================================================

export interface Character {
  id: CharacterId;
  name: string;
  title: string; // e.g., "The Alchemist"
  emoji: string;
  color: string; // hex color for theming
  description: string;
  philosophy: string; // inspirational quote
  signatureAbility: string;
  unlockRequirement: {
    foundationProgress: number; // percentage (e.g., 60)
    prerequisiteQuests?: QuestId[];
    skillRequirements?: SkillPrerequisite[]; // New: specific skill levels required
  };
}

// ============================================================================
// SKILL TREE STRUCTURE (Visual Representation)
// This structure is for visualizing the skill tree, not the core data.
// ============================================================================

export interface SkillTreeNode {
  skillId: SkillId; // Now refers to skills, not quests
  position: {
    x: number;
    y: number;
  };

  // Visual representation
  size?: "small" | "medium" | "large";
  shape?: "circle" | "hexagon" | "square";

  // Visual connections (for UI rendering)
  connections: {
    to: SkillId;
    type: "prerequisite" | "unlocks" | "synergy";
    strength?: "weak" | "medium" | "strong"; // visual weight
  }[];

  // Grouping information
  clusterId?: string; // for visual grouping
}

export interface SkillTree {
  name: string;
  description: string;

  // Layout configuration
  viewport: {
    width: number;
    height: number;
  };

  // All skill nodes and their positions
  nodes: SkillTreeNode[];

  // Visual groupings/clusters
  clusters: SkillCluster[];

  // Character-specific views
  characterViews: Record<CharacterId, CharacterSkillView>;
}

export interface SkillCluster {
  id: string;
  name: string;
  description: string;
  color: string;
  skills: SkillId[];

  // Visual bounds for rendering
  bounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };

  // Associated character (if any)
  primaryCharacter?: CharacterId;
}

export interface CharacterSkillView {
  characterId: CharacterId;
  name: string;

  // Skills most relevant to this character
  coreSkills: SkillId[]; // essential for this character
  supportingSkills: SkillId[]; // helpful but not required
  advancedSkills: SkillId[]; // mastery-level skills

  // Recommended learning path
  recommendedProgression: SkillProgression[];

  // Visual layout specific to this character
  layout?: {
    highlightedClusters: string[];
    dimmedSkills: SkillId[];
    specialConnections: {
      from: SkillId;
      to: SkillId;
      label: string;
    }[];
  };
}

export interface SkillProgression {
  phase: string; // "Foundation", "Specialization", "Mastery"
  description: string;
  skills: SkillId[];
  recommendedQuests: QuestId[];
}

// ============================================================================
// PROGRESS TRACKING
// These interfaces represent user-specific progress, not static game data.
// ============================================================================

export interface SkillProgress {
  skillId: SkillId;
  currentLevel: number;
  currentXP: number;
  totalXP: number; // lifetime XP earned in this skill
  status: SkillStatus;

  // Learning history
  xpHistory: XPEntry[];
  milestones: SkillMilestone[];

  // Practice tracking
  practiceTime: number; // minutes spent on skill-related activities
  lastPracticed?: Date;
}

export interface XPEntry {
  date: Date;
  amount: number;
  source: QuestId | "manual" | "bonus";
  description: string;
}

export interface SkillMilestone {
  level: number;
  achievedAt: Date;
  questContext?: QuestId; // quest that triggered the milestone
}

export interface QuestProgress {
  questId: QuestId;
  status: QuestStatus;
  currentStage?: StageId;
  completedStages: Set<StageId>;
  completedChallenges: Set<string>;
  startedAt?: Date;
  completedAt?: Date;
  timeSpent: number; // minutes

  // Skill XP earned from this quest
  skillXPEarned: Record<SkillId, number>; // How much XP this quest contributed to each skill
}

export interface UserProgress {
  // Skill mastery tracking
  skills: Record<SkillId, SkillProgress>;
  totalSkillLevels: number; // sum of all skill levels
  masteredSkills: SkillId[]; // skills at maxLevel

  // Quest completion tracking
  quests: Record<QuestId, QuestProgress>;
  completedQuests: QuestId[];

  // Character specialization
  selectedCharacter?: CharacterId;
  characterProgress: Record<CharacterId, CharacterProgress>;

  // Overall progress metrics
  totalXP: number; // sum of all skill XP
  totalTimeSpent: number; // minutes
  achievements: Achievement[];

  // Learning preferences
  preferredLearningStyle?: "visual" | "hands-on" | "theoretical" | "mixed";
  focusAreas: SkillCategory[];
}

export interface CharacterProgress {
  characterId: CharacterId;

  // Skill development in character's domain
  coreSkillsLevel: number; // average level of core skills
  totalSkillsLevel: number; // average level of all relevant skills

  // Character-specific milestones
  milestones: CharacterMilestone[];

  // Specialization depth
  specializationScore: number; // 0-100, how deep vs broad

  // Character narrative progression
  currentTitle?: string; // "Apprentice Alchemist", "Master Architect"
  titleHistory: TitleHistory[];
}

export interface CharacterMilestone {
  id: string;
  name: string;
  description: string;
  achievedAt: Date;
  triggeredBy: "skill-level" | "quest-completion" | "xp-threshold" | "special";
}

export interface TitleHistory {
  title: string;
  earnedAt: Date;
  earnedBy: string; // description of achievement
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  category: "foundation" | "character" | "community" | "special";
}

// ============================================================================
// LEARNING PATHWAYS (Dynamic Quest Sequences)
// ============================================================================

export interface LearningPathway {
  id: string;
  name: string;
  description: string;

  // Target outcomes
  targetSkills: SkillId[];
  targetLevels: Record<SkillId, number>;

  // Recommended quest sequence
  questSequence: PathwayStep[];

  // Pathway metadata
  estimatedDuration: number; // hours
  difficulty: DifficultyLevel;

  // Prerequisites to start this pathway
  requirements: {
    skills: SkillPrerequisite[];
    quests: QuestId[];
  };

  // Character relevance
  recommendedFor: CharacterId[];

  // Community features
  participantCount?: number;
  successRate?: number; // percentage who complete the pathway
}

export interface PathwayStep {
  order: number;
  type: "quest" | "practice" | "milestone-check" | "community-interaction";

  // Quest step
  questId?: QuestId;
  optional?: boolean;

  // Practice step
  practiceDescription?: string;
  practiceSkills?: SkillId[];
  estimatedTime?: number;

  // Milestone check
  milestoneCheck?: {
    skillId: SkillId;
    minimumLevel: number;
    description: string;
  };

  // Community interaction
  communityTask?: {
    type: "share-progress" | "help-other" | "join-challenge" | "create-content";
    description: string;
  };
}

// ============================================================================
// APPLICATION STATE
// ============================================================================

export interface AppState {
  // Current view
  currentView: "skill-tree" | "quest-tutorial" | "profile" | "pathway-overview";

  // Active content
  selectedQuest?: QuestId;
  selectedCharacter?: CharacterId;
  selectedSkill?: SkillId;
  selectedPathway?: string;

  // User data
  userProgress: UserProgress;

  // UI state
  ui: {
    skillTree: {
      zoomLevel: number;
      centerPosition: { x: number; y: number };
      selectedNodes: SkillId[]; // Now refers to SkillIds
      filterCategory?: SkillCategory;
      filterCharacter?: CharacterId;
    };

    tutorial: {
      sidebarOpen: boolean;
      currentStage: StageId;
      autoAdvance: boolean;
    };

    preferences: {
      theme: "dark" | "light";
      animations: boolean;
      notifications: boolean;
      autoSaveProgress: boolean;
    };
  };

  // Community data (cached/local)
  communityData: {
    challenges: CommunityChallenge[];
    recentActivity: CommunityActivity[];
    leaderboards: Leaderboard[];
  };
}

export interface CommunityChallenge {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;

  // Challenge requirements
  requiredSkills: SkillPrerequisite[]; // Can now require skills
  requiredQuests: QuestId[];
  targetCharacters?: CharacterId[];

  // Participation tracking
  participantCount: number;
  submissions: ChallengeSubmission[];

  // Social elements
  hashtag: string;
  platforms: SocialPlatform[];
}

export interface ChallengeSubmission {
  userId: string;
  username: string;
  submittedAt: Date;
  content: {
    description: string;
    mediaUrl?: string;
    projectFiles?: string[];
  };
  votes: number;
}

export interface SocialPlatform {
  name: "instagram" | "reddit" | "youtube" | "discord";
  url?: string;
  hashtags: string[];
  template: string; // message template with placeholders
}

export interface CommunityActivity {
  id: string;
  type:
    | "quest-completed"
    | "challenge-joined"
    | "milestone-reached"
    | "shared-content"
    | "skill-mastered";
  userId: string;
  username: string;
  timestamp: Date;
  data: Record<string, any>;
}

export interface Leaderboard {
  id: string;
  name: string;
  period: "weekly" | "monthly" | "all-time";
  entries: LeaderboardEntry[];
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  score: number; // Could be XP, skill levels, etc.
  characterId?: CharacterId;
}

// ============================================================================
// DATA VALIDATION & UTILITIES (Schema definition only)
// These would typically live in a separate utility file, but the type
// definition remains here for completeness.
// ============================================================================

export const QuestSchema = {
  type: "object",
  required: [
    "id",
    "name",
    "category",
    "difficulty",
    "estimatedDuration",
    "stages",
    "skillsAwarded", // Now required
    "skillsRequired", // Now required
  ],
  properties: {
    id: { type: "string", pattern: "^[a-z0-9-]+$" },
    name: { type: "string", minLength: 1, maxLength: 100 },
    category: {
      enum: ["foundation", "character-path", "advanced", "community"],
    },
    difficulty: { type: "integer", minimum: 1, maximum: 5 },
    estimatedDuration: { type: "integer", minimum: 5, maximum: 300 },
    skillsAwarded: {
      type: "array",
      items: {
        type: "object",
        required: ["skillId", "experiencePoints"],
        properties: {
          skillId: { type: "string" },
          experiencePoints: { type: "integer", minimum: 0 },
        },
      },
      minItems: 1,
    },
    skillsRequired: {
      type: "array",
      items: {
        type: "object",
        required: ["skillId", "minimumLevel", "required"],
        properties: {
          skillId: { type: "string" },
          minimumLevel: { type: "integer", minimum: 1 },
          required: { type: "boolean" },
        },
      },
    },
    stages: {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        required: ["id", "title", "duration", "content", "completionCriteria"],
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          duration: { type: "integer", minimum: 1 },
          content: {
            type: "object",
            required: ["type"],
            properties: {
              type: { enum: ["text", "video", "interactive", "mixed"] },
            },
          },
          challenge: { type: "object" }, // More detailed schema could be here
          completionCriteria: { type: "object" }, // More detailed schema could be here
        },
      },
    },
  },
} as const;

export const SkillSchema = {
  type: "object",
  required: [
    "id",
    "name",
    "category",
    "icon",
    "description",
    "relevantCharacters",
    "levels",
    "maxLevel",
    "prerequisites",
    "unlocks",
    "enablesQuests",
    "description_detailed",
    "practiceIdeas",
    "realWorldApplications",
  ],
  properties: {
    id: { type: "string", pattern: "^[a-z0-9-]+$" },
    name: { type: "string", minLength: 1, maxLength: 100 },
    category: { enum: ["technical", "creative", "workflow", "performance"] },
    icon: { type: "string" },
    color: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
    description: { type: "string", minLength: 1 },
    relevantCharacters: {
      type: "array",
      items: { enum: ["sound-designer", "vocalist", "dj", "producer"] },
      minItems: 1,
    },
    primaryCharacter: {
      enum: ["sound-designer", "vocalist", "dj", "producer"],
    },
    levels: {
      type: "array",
      items: {
        type: "object",
        required: ["level", "name", "description", "requirements", "rewards"],
        properties: {
          level: { type: "integer", minimum: 1 },
          name: { type: "string" },
          description: { type: "string" },
          requirements: {
            type: "object",
            required: ["experiencePoints"],
            properties: {
              experiencePoints: { type: "integer", minimum: 0 },
              requiredQuests: { type: "array", items: { type: "string" } },
              practicalRequirements: {
                type: "array",
                items: { type: "string" },
              },
            },
          },
          rewards: { type: "object" }, // More detailed schema
        },
      },
      minItems: 1,
    },
    maxLevel: { type: "integer", minimum: 1 },
    prerequisites: {
      type: "array",
      items: {
        type: "object",
        required: ["skillId", "minimumLevel", "required"],
        properties: {
          skillId: { type: "string" },
          minimumLevel: { type: "integer", minimum: 1 },
          required: { type: "boolean" },
        },
      },
    },
    unlocks: { type: "array", items: { type: "string" } },
    enablesQuests: { type: "array", items: { type: "string" } },
    description_detailed: { type: "string", minLength: 1 },
    practiceIdeas: { type: "array", items: { type: "string" }, minItems: 1 },
    realWorldApplications: {
      type: "array",
      items: { type: "string" },
      minItems: 1,
    },
  },
} as const;

export const CharacterSchema = {
  type: "object",
  required: [
    "id",
    "name",
    "title",
    "emoji",
    "color",
    "description",
    "philosophy",
    "signatureAbility",
    "unlockRequirement",
  ],
  properties: {
    id: { enum: ["sound-designer", "vocalist", "dj", "producer"] },
    name: { type: "string" },
    title: { type: "string" },
    emoji: { type: "string" },
    color: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
    description: { type: "string" },
    philosophy: { type: "string" },
    signatureAbility: { type: "string" },
    unlockRequirement: {
      type: "object",
      required: ["foundationProgress"],
      properties: {
        foundationProgress: { type: "integer", minimum: 0, maximum: 100 },
        prerequisiteQuests: { type: "array", items: { type: "string" } },
        skillRequirements: {
          type: "array",
          items: {
            type: "object",
            required: ["skillId", "minimumLevel"],
            properties: {
              skillId: { type: "string" },
              minimumLevel: { type: "integer", minimum: 1 },
            },
          },
        },
      },
    },
  },
} as const;
