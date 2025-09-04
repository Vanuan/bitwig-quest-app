"use client";

import { useState, useEffect } from "react";
import { QuestTutorial } from "../quest";
import { LevelUpNotification, AchievementNotification } from "../feedback";
import { SocialSharePanel } from "../social";
import { WelcomeOverlay } from "./WelcomeOverlay";
import { LearningJourney } from "../learning";
import { MainLayout } from "../layout";
// import { ProfilePage } from "../profile"; // Uncomment when ready to use
import {
  CharacterDashboard,
  CharacterSkillMap,
  CharacterSelection,
} from "../character";
import {
  useCurrentView,
  useSelectedQuest,
  useUserProgress,
  useUIActions,
  useQuestActions,
  useCharacterActions,
  useQuestNavigation,
  useCharacterSelection,
  useLevelUpNotification,
  useAchievementNotification,
  useSocialShare,
  useStoreInitialization,
  useShowCharacterSelectionModal,
} from "@/src/stores/hooks";
import { useAppStore } from "@/src/stores/index";
import { getQuestById } from "@/lib/quest-data";
import type { QuestId } from "@/lib/types";

export function App() {
  // Zustand store hooks
  const currentView = useCurrentView();
  const selectedQuest = useSelectedQuest();
  const userProgress = useUserProgress();
  const { initializeStore, isInitialized } = useStoreInitialization();

  // UI state hooks
  const levelUpNotification = useLevelUpNotification();
  const achievementNotification = useAchievementNotification();
  const socialShare = useSocialShare();
  const showCharacterSelectionModal = useShowCharacterSelectionModal();

  // Action hooks
  const {
    setView,
    dismissNotification,
    closeSharePanel,
    closeCharacterSelectionModal,
    openCharacterSelectionModal,
  } = useUIActions();
  const { completeStage, completeChallenge, completeQuest } = useQuestActions();
  const { handleQuestSelect } = useQuestNavigation();
  const { handleCharacterSelect } = useCharacterSelection();

  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem("bitwig-quest-welcome-seen");
    const hasProgress = Object.keys(userProgress.quests).length > 0;

    if (!hasSeenWelcome && !hasProgress) {
      setShowWelcome(true);
    }
  }, [userProgress.quests]);

  useEffect(() => {
    // Initialize store on first load
    initializeStore();
  }, [initializeStore]);

  const handleStageComplete = (questId: QuestId, stageId: string) => {
    completeStage(questId, stageId);
  };

  const handleChallengeComplete = (questId: QuestId, challengeId: string) => {
    completeChallenge(questId, challengeId);
  };

  const handleQuestComplete = (questId: QuestId) => {
    completeQuest(questId);
  };

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
    localStorage.setItem("bitwig-quest-welcome-seen", "true");
  };

  // When returning from a quest tutorial, go back to the main journey view
  const handleBackToJourney = () => {
    setView("journey");
  };

  if (showWelcome) {
    return (
      <WelcomeOverlay
        onClose={handleWelcomeComplete}
        onStartJourney={handleWelcomeComplete}
      />
    );
  }

  return (
    <MainLayout>
      {/* Render the appropriate view based on currentView state */}
      {currentView === "journey" && (
        <LearningJourney
          userProgress={userProgress}
          onQuestSelect={handleQuestSelect}
          onViewChange={setView}
          onOpenCharacterSelection={openCharacterSelectionModal}
        />
      )}

      {currentView === "quest-tutorial" && selectedQuest && (
        <QuestTutorial
          questId={selectedQuest}
          userProgress={userProgress}
          onStageComplete={handleStageComplete}
          onChallengeComplete={handleChallengeComplete}
          onQuestComplete={handleQuestComplete}
          onBack={handleBackToJourney}
        />
      )}

      {currentView === "dashboard" && (
        <CharacterDashboard
          userProgress={userProgress}
          onViewChange={setView}
          onOpenCharacterSelection={openCharacterSelectionModal}
        />
      )}

      {currentView === "skill-map" && (
        <CharacterSkillMap
          userProgress={userProgress}
          onSkillSelect={(skillId) => {
            /* Optional: handle skill selection further if needed */
          }}
          onCharacterSelect={handleCharacterSelect}
          onViewChange={setView}
          onOpenCharacterSelection={openCharacterSelectionModal}
        />
      )}

      {/* Example of how ProfilePage would be integrated:
      {currentView === "profile" && (
        <ProfilePage
          userProgress={userProgress}
          onViewChange={setView}
          onOpenCharacterSelection={openCharacterSelectionModal}
        />
      )}
      */}

      {/* Notifications */}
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
    </MainLayout>
  );
}
