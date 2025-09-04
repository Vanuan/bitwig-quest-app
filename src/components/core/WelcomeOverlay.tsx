"use client"
import { X, Play, Trophy, Users } from "lucide-react"

interface WelcomeOverlayProps {
  onClose: () => void
  onStartJourney: () => void
}

export function WelcomeOverlay({ onClose, onStartJourney }: WelcomeOverlayProps) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-xl border border-gray-600 max-w-2xl w-full p-8 relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-700 rounded transition-all">
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎵</div>
          <h1 className="text-3xl font-bold text-blue-400 mb-2">Welcome to Bitwig Quest!</h1>
          <p className="text-gray-300 text-lg">Your RPG-style journey to mastering Bitwig Studio on Linux</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4 bg-gray-900 rounded-lg">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-bold text-yellow-400 mb-2">Foundation Skills</h3>
            <p className="text-sm text-gray-400">Master Linux audio, interface navigation, and recording basics</p>
          </div>

          <div className="text-center p-4 bg-gray-900 rounded-lg">
            <div className="text-3xl mb-2">🎭</div>
            <h3 className="font-bold text-purple-400 mb-2">Character Paths</h3>
            <p className="text-sm text-gray-400">
              Choose your specialization: Producer, Sound Designer, Vocalist, or DJ
            </p>
          </div>

          <div className="text-center p-4 bg-gray-900 rounded-lg">
            <div className="text-3xl mb-2">🏆</div>
            <h3 className="font-bold text-green-400 mb-2">Achievements</h3>
            <p className="text-sm text-gray-400">Earn XP, unlock achievements, and share your progress</p>
          </div>
        </div>

        <div className="bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg p-4 mb-6">
          <h4 className="font-bold text-blue-400 mb-2">How It Works:</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-blue-400" />
              <span>Complete interactive tutorials and challenges</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <span>Earn XP and unlock new quests as you progress</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-green-400" />
              <span>Share achievements and connect with the community</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={onStartJourney}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start Your Journey
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all"
          >
            Skip Intro
          </button>
        </div>
      </div>
    </div>
  )
}
