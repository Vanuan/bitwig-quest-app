"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { BookOpen, Target, ChevronDown, User, RefreshCw } from "lucide-react";
import { characters } from "@/lib/quest-data";
import { useUserProgress, useUIActions } from "@/src/stores/hooks";
import type { MainAppView } from "@/src/stores/types";

interface AppLayoutWrapperProps {
  children: React.ReactNode;
}

export const AppLayoutWrapper = ({ children }: AppLayoutWrapperProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const userProgress = useUserProgress();
  const { openCharacterSelectionModal } = useUIActions();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigationItems = [
    {
      id: "journey" as MainAppView,
      label: "Journey",
      icon: BookOpen,
      href: "/journey",
    },
    {
      id: "skill-map" as MainAppView,
      label: "Skills",
      icon: Target,
      href: "/skills",
    },
  ];

  const getCurrentViewFromPath = (): MainAppView => {
    if (pathname.startsWith("/dashboard")) return "dashboard";
    if (pathname.startsWith("/skills")) return "skill-map";
    if (pathname.startsWith("/quest")) return "quest-tutorial";
    return "journey";
  };

  const handleNavigation = (item: (typeof navigationItems)[0]) => {
    router.push(item.href);
  };

  const handleProfileClick = () => {
    router.push("/dashboard");
    setShowProfileDropdown(false);
  };

  const handleCharacterSelection = () => {
    openCharacterSelectionModal();
    setShowProfileDropdown(false);
  };

  const getPageTitle = (): { title: string; subtitle: string } => {
    const currentView = getCurrentViewFromPath();

    switch (currentView) {
      case "dashboard":
        return {
          title: "Profile & Progress",
          subtitle: "Track your journey and achievements",
        };
      case "skill-map":
        return {
          title: "Skill Tree",
          subtitle: "Master your craft through focused skill development",
        };
      case "quest-tutorial":
        return {
          title: "Quest Tutorial",
          subtitle: "Learn step by step with interactive guidance",
        };
      default:
        return {
          title: "Bitwig Mastery",
          subtitle: "Your path to audio production expertise",
        };
    }
  };

  const { title, subtitle } = getPageTitle();
  const currentView = getCurrentViewFromPath();
  const currentCharacter = userProgress.selectedCharacter
    ? characters[userProgress.selectedCharacter]
    : null;

  // Don't show navigation on quest tutorial pages for immersive experience
  const showNavigation = !pathname.startsWith("/quest/");

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfileDropdown]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {showNavigation && (
        <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
          <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-6">
            <div className="flex items-center justify-between py-3 sm:py-4">
              {/* Left side - Title and description */}
              <div className="flex-shrink-0 min-w-0">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-400 truncate">
                  {title}
                </h1>
                <p className="text-xs sm:text-sm text-gray-400 hidden sm:block truncate">
                  {subtitle}
                </p>
              </div>

              {/* Right side - Navigation and Avatar */}
              <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
                {/* Main Navigation */}
                <nav className="flex items-center gap-1">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavigation(item)}
                        className={`px-2 sm:px-3 md:px-4 py-2 rounded flex items-center gap-1 sm:gap-2 transition-all text-xs sm:text-sm ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                        }`}
                      >
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="hidden sm:inline whitespace-nowrap">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Character Avatar Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-700 transition-all"
                    style={{
                      backgroundColor: currentCharacter
                        ? `${currentCharacter.color}15`
                        : "#374151",
                      border: `1px solid ${currentCharacter ? `${currentCharacter.color}40` : "#6b7280"}`,
                    }}
                  >
                    {/* Character Avatar */}
                    <div
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-lg sm:text-xl"
                      style={{
                        backgroundColor: currentCharacter
                          ? `${currentCharacter.color}25`
                          : "#4b5563",
                        border: `2px solid ${currentCharacter ? currentCharacter.color : "#6b7280"}`,
                      }}
                    >
                      {currentCharacter ? currentCharacter.emoji : "🎭"}
                    </div>

                    {/* Character info (hidden on mobile) */}
                    {currentCharacter && (
                      <div className="hidden md:block text-left">
                        <div className="text-sm font-medium text-white truncate">
                          {currentCharacter.name}
                        </div>
                        <div className="text-xs text-gray-400 truncate">
                          {currentCharacter.title}
                        </div>
                      </div>
                    )}

                    {/* "Choose Path" text when no character selected (hidden on mobile) */}
                    {!currentCharacter && (
                      <div className="hidden md:block text-left">
                        <div className="text-sm font-medium text-white">
                          Choose Path
                        </div>
                        <div className="text-xs text-gray-400">
                          Select Character
                        </div>
                      </div>
                    )}

                    {/* Dropdown indicator */}
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform ${
                        showProfileDropdown ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {showProfileDropdown && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-gray-800 border border-gray-600 rounded-lg shadow-xl z-50">
                      {/* Current Character Section */}
                      {currentCharacter ? (
                        <div className="p-3 border-b border-gray-600">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                              style={{
                                backgroundColor: `${currentCharacter.color}25`,
                                border: `2px solid ${currentCharacter.color}`,
                              }}
                            >
                              {currentCharacter.emoji}
                            </div>
                            <div>
                              <div className="font-medium text-white">
                                {currentCharacter.name}
                              </div>
                              <div className="text-sm text-gray-400">
                                {currentCharacter.title}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 border-b border-gray-600">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl bg-gray-600">
                              🎭
                            </div>
                            <div>
                              <div className="font-medium text-white">
                                No Character Selected
                              </div>
                              <div className="text-sm text-gray-400">
                                Choose your learning path
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Profile Actions */}
                      <div className="py-2">
                        <button
                          onClick={handleProfileClick}
                          className={`w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-700 text-sm ${
                            currentView === "dashboard"
                              ? "bg-gray-700 text-blue-400"
                              : ""
                          }`}
                        >
                          <User className="w-4 h-4 text-gray-400" />
                          <span>View Profile & Progress</span>
                        </button>

                        <button
                          onClick={handleCharacterSelection}
                          className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-700 text-sm"
                        >
                          <RefreshCw className="w-4 h-4 text-gray-400" />
                          <span>Change Learning Path</span>
                        </button>
                      </div>

                      {/* Quick Character Switcher */}
                      {currentCharacter && (
                        <div className="border-t border-gray-600 p-2">
                          <div className="text-xs text-gray-400 px-2 py-1 mb-2">
                            Quick Switch
                          </div>
                          <div className="grid grid-cols-4 gap-1">
                            {Object.entries(characters).map(([id, char]) => (
                              <button
                                key={id}
                                onClick={() => {
                                  // This would typically use a character selection action
                                  // For now, we'll just close the dropdown and open the modal
                                  setShowProfileDropdown(false);
                                  openCharacterSelectionModal();
                                }}
                                className={`p-2 rounded text-lg hover:bg-gray-700 transition-all ${
                                  userProgress.selectedCharacter === id
                                    ? "ring-2"
                                    : ""
                                }`}
                                style={
                                  userProgress.selectedCharacter === id
                                    ? { ringColor: char.color }
                                    : {}
                                }
                                title={`${char.name} - ${char.title}`}
                              >
                                {char.emoji}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="w-full min-h-screen">
        <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-6">
          {children}
        </div>
      </main>
    </div>
  );
};
