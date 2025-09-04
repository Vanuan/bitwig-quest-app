"use client";

import { useEffect } from "react";
import { useStoreInitialization } from "@/src/stores/hooks";
import { LevelUpNotification, AchievementNotification } from "../feedback";
import { SocialSharePanel } from "../social";
import { CharacterSelection } from "../character";
import {
  useUIActions,
  useLevelUpNotification,
  useAchievementNotification,
  useSocialShare,
  useShowCharacterSelectionModal,
  useUserProgress,
  useCharacterSelection,
} from "@/src/stores/hooks";

interface AppProvidersProps {
  children: React.ReactNode;
}

function AppProvidersInner({ children }: AppProvidersProps) {
  const { initializeStore } = useStoreInitialization();

  // UI state hooks
  const levelUpNotification = useLevelUpNotification();
  const achievementNotification = useAchievementNotification();
  const socialShare = useSocialShare();
  const showCharacterSelectionModal = useShowCharacterSelectionModal();
  const userProgress = useUserProgress();

  // Action hooks
  const { dismissNotification, closeSharePanel, closeCharacterSelectionModal } = useUIActions();
  const { handleCharacterSelect } = useCharacterSelection();

  useEffect(() => {
    // Initialize store on app start
    initializeStore();
  }, [initializeStore]);

  return (
    <>
      {children}

      {/* Global Notifications */}
      <LevelUpNotification
        visible={levelUpNotification.visible}
        level={levelUpNotification.level}
        xpGained={levelUpNotification.xp}
        onClose={() => dismissNotification("levelUp")}
      />

      <AchievementNotification
        visible={achievementNotification.visible}
        achievement={achievementNotification.achievement}
        onClose={() => dismissNotification("achievement")}
      />

      {/* Character Selection Modal */}
      <CharacterSelection
        userProgress={userProgress}
        onCharacterSelect={handleCharacterSelect}
        onClose={closeCharacterSelectionModal}
        visible={showCharacterSelectionModal}
      />

      {/* Social Share Panel */}
      {socialShare.visible && (
        <SocialSharePanel
          quest={socialShare.quest}
          userProgress={userProgress}
          achievement={socialShare.achievement}
          onClose={() => closeSharePanel()}
        />
      )}
    </>
  );
}

export function AppProviders({ children }: AppProvidersProps) {
  return <AppProvidersInner>{children}</AppProvidersInner>;
}
