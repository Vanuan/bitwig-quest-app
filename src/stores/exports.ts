// Main store and hooks
export { useAppStore } from './index';
export * from './hooks';
export * from './types';

// Re-export commonly used types from lib/types for convenience
export type {
  UserProgress,
  QuestProgress,
  QuestId,
  CharacterId,
  SkillId,
  Achievement,
  Quest,
  CharacterProgress,
} from '@/lib/types';
