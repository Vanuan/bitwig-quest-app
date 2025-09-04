import type {
  Character,
  CharacterId,
  Quest,
  QuestCategory,
  QuestId,
  Skill,
  SkillId,
  SkillPrerequisite,
} from "./types";

// ============================================================================
// SKILLS DEFINITIONS
// ============================================================================

export const skills: Record<SkillId, Skill> = {
  "linux-audio-basics": {
    id: "linux-audio-basics",
    name: "Linux Audio Systems",
    shortName: "Linux Audio",
    category: "technical",
    icon: "🔧",
    color: "#60a5fa",
    description:
      "Understanding and configuring Linux audio architecture for music production.",
    relevantCharacters: ["sound-designer", "vocalist", "dj", "producer"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Novice",
        description: "Basic audio driver knowledge and system setup.",
        requirements: { experiencePoints: 0 },
        rewards: {
          title: "Audio Explorer",
          unlocksQuests: ["linux-audio-setup"],
        },
      },
      {
        level: 2,
        name: "Apprentice",
        description:
          "PipeWire/JACK configuration and basic real-time optimization.",
        requirements: {
          experiencePoints: 100,
          requiredQuests: ["linux-audio-setup"],
        },
        rewards: {
          title: "System Tuner",
          unlocksSkills: ["interface-navigation"],
          unlocksQuests: ["interface-navigation"],
        },
      },
      {
        level: 3,
        name: "Expert",
        description:
          "Advanced real-time optimization and multi-device routing.",
        requirements: {
          experiencePoints: 300,
          practicalRequirements: [
            "Achieve <5ms latency",
            "Configure multi-interface setup",
          ],
        },
        rewards: { title: "Audio Architect", badge: "linux-audio-master" },
      },
    ],
    maxLevel: 3,
    prerequisites: [],
    unlocks: ["interface-navigation", "audio-routing"],
    enablesQuests: ["interface-navigation", "recording-basics"],
    description_detailed:
      "Master the Linux audio stack from ALSA to PipeWire, optimize for real-time performance, and troubleshoot common issues.",
    practiceIdeas: [
      "Configure different audio drivers (ALSA, JACK, PipeWire) and compare performance.",
      "Optimize system latency using kernel and process priority settings.",
      "Set up multi-device routing for complex studio environments.",
    ],
    realWorldApplications: [
      "Professional audio workstation setup for studios.",
      "Live performance systems with minimal latency.",
      "Developing custom audio applications on Linux.",
    ],
  },
  "interface-navigation": {
    id: "interface-navigation",
    name: "Interface Navigation",
    shortName: "UI Navigation",
    category: "workflow",
    icon: "🗺️",
    color: "#34d399",
    description: "Mastering DAW interface and optimizing workflow efficiency.",
    relevantCharacters: ["sound-designer", "vocalist", "dj", "producer"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Novice",
        description: "Basic panel navigation and understanding of main views.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["linux-audio-setup"],
        },
        rewards: {
          title: "Interface Explorer",
          unlocksQuests: ["interface-navigation-quest"],
        },
      },
      {
        level: 2,
        name: "Efficient",
        description: "Custom layouts, keyboard shortcuts, and view management.",
        requirements: {
          experiencePoints: 75,
          requiredQuests: ["interface-navigation-quest"],
        },
        rewards: {
          title: "Workflow Optimizer",
          unlocksSkills: ["workflow-optimization"],
        },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "linux-audio-basics", minimumLevel: 1, required: true },
    ],
    unlocks: ["recording-techniques", "audio-editing", "workflow-optimization"],
    enablesQuests: ["recording-basics", "editing-fundamentals"],
    description_detailed:
      "Navigate Bitwig's unique panel system efficiently, customize workspaces for different tasks, and master keyboard shortcuts for fluid operation.",
    practiceIdeas: [
      "Create custom panel layouts for mixing, editing, and live performance.",
      "Learn and practice core keyboard shortcuts for common actions.",
      "Optimize workspace for specific tasks like sound design or vocal production.",
    ],
    realWorldApplications: [
      "Speeding up production workflow in any studio setting.",
      "Seamless transitions during live performances.",
      "Efficient project management and organization.",
    ],
  },
  "audio-routing": {
    id: "audio-routing",
    name: "Audio Routing & Signal Flow",
    shortName: "Audio Routing",
    category: "technical",
    icon: "🔌",
    color: "#fbbf24",
    description:
      "Understanding how audio signals move through systems and devices.",
    relevantCharacters: ["sound-designer", "dj", "producer"],
    primaryCharacter: "sound-designer",
    levels: [
      {
        level: 1,
        name: "Basic",
        description: "Simple input/output routing and track signal flow.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["basic-effect-chains"],
        },
        rewards: { title: "Signal Tracker" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Send/return setups, parallel processing, and nested device chains.",
        requirements: {
          experiencePoints: 150,
          requiredQuests: ["basic-effect-chains"],
        },
        rewards: {
          title: "Router Master",
          unlocksSkills: ["mixing-techniques"],
        },
      },
      {
        level: 3,
        name: "Creative",
        description:
          "Complex routing matrices, feedback loops, and multi-output instruments.",
        requirements: {
          experiencePoints: 300,
          practicalRequirements: [
            "Create a complex routing matrix (8+ sends)",
            "Design a controlled feedback loop",
          ],
        },
        rewards: { title: "Routing Wizard", badge: "routing-master" },
      },
    ],
    maxLevel: 3,
    prerequisites: [
      { skillId: "interface-navigation", minimumLevel: 1, required: true },
    ],
    unlocks: ["mixing-techniques", "live-performance", "creative-routing"],
    enablesQuests: ["basic-effect-chains", "advanced-routing-quest"],
    description_detailed:
      "Master complex signal routing, set up send/return effects, implement parallel processing, and design multi-output instruments for advanced sound design and mixing.",
    practiceIdeas: [
      "Set up send/return chains for reverb and delay across multiple tracks.",
      "Create parallel compression setups for drums and vocals.",
      "Experiment with creative feedback loops and sidechain routing.",
      "Route multi-output instruments to individual mixer tracks.",
    ],
    realWorldApplications: [
      "Professional mixing and mastering workflows.",
      "Setting up complex live performance rigs.",
      "Advanced sound design and modular synthesis patching.",
    ],
  },
  "recording-techniques": {
    id: "recording-techniques",
    name: "Recording Techniques",
    shortName: "Recording",
    category: "technical",
    icon: "🎤",
    color: "#f87171",
    description: "Mastering the art of capturing high-quality audio and MIDI.",
    relevantCharacters: ["vocalist", "producer", "sound-designer"],
    primaryCharacter: "vocalist",
    levels: [
      {
        level: 1,
        name: "Basic",
        description:
          "Setting input levels, monitoring, and basic audio/MIDI recording.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["recording-basics"],
        },
        rewards: { title: "Capture Initiate" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Punch-in recording, comping, and advanced microphone techniques.",
        requirements: {
          experiencePoints: 150,
          requiredQuests: ["vocal-capture-mastery"],
        },
        rewards: {
          title: "Audio Engineer Apprentice",
          unlocksSkills: ["vocal-recording"],
        },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "interface-navigation", minimumLevel: 1, required: true },
    ],
    unlocks: ["audio-editing", "vocal-recording"],
    enablesQuests: ["recording-basics", "vocal-capture-mastery"],
    description_detailed:
      "Learn optimal gain staging, direct vs. software monitoring, microphone selection and placement, and efficient punch-in and comping workflows for both audio and MIDI.",
    practiceIdeas: [
      "Record multiple takes of a vocal performance and practice comping.",
      "Experiment with different microphone placements for drums or acoustic guitar.",
      "Set up MIDI recording with multiple instruments and controller mapping.",
    ],
    realWorldApplications: [
      "Studio recording for vocals, instruments, and foley.",
      "Capturing live performances and jams.",
      "Producing podcasts and voice-overs.",
    ],
  },
  "audio-editing": {
    id: "audio-editing",
    name: "Audio Editing",
    shortName: "Editing",
    category: "workflow",
    icon: "✂️",
    color: "#a78bfa",
    description: "Precision editing of audio events and clips.",
    relevantCharacters: ["vocalist", "producer", "sound-designer"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Basic",
        description:
          "Cutting, fading, time-stretching, and basic quantization.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["editing-fundamentals"],
        },
        rewards: { title: "Audio Sculptor" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Comping multiple takes, pitch correction, and advanced beat slicing.",
        requirements: {
          experiencePoints: 150,
          requiredQuests: ["take-weaving"],
        },
        rewards: { title: "Edit Master", unlocksSkills: ["vocal-processing"] },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "interface-navigation", minimumLevel: 1, required: true },
    ],
    unlocks: ["vocal-processing", "beat-slicing"],
    enablesQuests: ["editing-fundamentals", "take-weaving"],
    description_detailed:
      "Utilize Bitwig's non-destructive editing tools to cut, crossfade, time-stretch, reverse, and quantize audio events, including comping and detailed clip manipulation.",
    practiceIdeas: [
      "Edit a drum loop by slicing and rearranging individual hits.",
      "Comp the best sections from multiple vocal takes into a single, perfect performance.",
      "Experiment with creative time-stretching and reversal for sound design.",
    ],
    realWorldApplications: [
      "Refining vocal performances in pop and R&B.",
      "Creating glitch effects and experimental soundscapes.",
      "Cleaning up recordings for film and broadcast.",
    ],
  },
  "effect-processing": {
    id: "effect-processing",
    name: "Effect Processing",
    shortName: "Effects",
    category: "technical",
    icon: "🔗",
    color: "#f9a8d4",
    description:
      "Applying and understanding audio effects for mixing and sound design.",
    relevantCharacters: ["sound-designer", "producer", "dj"],
    primaryCharacter: "sound-designer",
    levels: [
      {
        level: 1,
        name: "Basic",
        description: "Using EQ, compression, reverb, and delay.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["basic-effect-chains"],
        },
        rewards: { title: "Effect Explorer" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Parallel effects, creative modulation, and advanced device chains.",
        requirements: {
          experiencePoints: 150,
          requiredQuests: ["basic-effect-chains"],
        },
        rewards: {
          title: "Effect Alchemist",
          unlocksSkills: ["synthesis-design"],
        },
      },
      {
        level: 3,
        name: "Mastery",
        description: "Granular, spectral, and complex multi-effect routing.",
        requirements: {
          experiencePoints: 300,
          practicalRequirements: [
            "Build a complex multi-band effect rack",
            "Design a unique granular texture",
          ],
        },
        rewards: { title: "Effects Wizard", badge: "effects-master" },
      },
    ],
    maxLevel: 3,
    prerequisites: [
      { skillId: "audio-routing", minimumLevel: 1, required: true },
    ],
    unlocks: ["synthesis-design", "granular-processing", "spectral-processing"],
    enablesQuests: ["basic-effect-chains", "effects-wizardry"],
    description_detailed:
      "Learn to apply essential effects like EQ, compression, reverb, and delay effectively. Progress to parallel processing, creative modulation, and advanced effects like granular and spectral manipulation.",
    practiceIdeas: [
      "Mix a drum track using only Bitwig's native EQ and Compressor.",
      "Design a spacey delay and reverb for a lead synth.",
      "Experiment with frequency shifters and ring modulators for alien sound effects.",
    ],
    realWorldApplications: [
      "Professional mixing and mastering.",
      "Sound design for film, games, and music.",
      "Live performance effects manipulation.",
    ],
  },
  "mixing-techniques": {
    id: "mixing-techniques",
    name: "Mixing Techniques",
    shortName: "Mixing",
    category: "technical",
    icon: "🎚️",
    color: "#c084fc",
    description:
      "Achieving balance, clarity, and depth in your musical productions.",
    relevantCharacters: ["producer", "sound-designer", "dj"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Basic",
        description: "Volume balancing, panning, and basic EQ.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["sonic-balance"],
        },
        rewards: { title: "Mix Foundation" },
      },
      {
        level: 2,
        name: "Intermediate",
        description:
          "Dynamic processing, spatial effects, and spectral balancing.",
        requirements: {
          experiencePoints: 200,
          requiredQuests: ["sonic-balance"],
        },
        rewards: {
          title: "Mix Engineer Apprentice",
          unlocksSkills: ["mastering-fundamentals"],
        },
      },
      {
        level: 3,
        name: "Advanced",
        description:
          "Advanced bus processing, mix glue, and genre-specific mixing.",
        requirements: {
          experiencePoints: 450,
          practicalRequirements: [
            "Mix a full song to a professional standard",
            "Achieve a competitive mix loudness",
          ],
        },
        rewards: { title: "Mix Master", badge: "mixing-legend" },
      },
    ],
    maxLevel: 3,
    prerequisites: [
      { skillId: "audio-routing", minimumLevel: 2, required: true },
      { skillId: "effect-processing", minimumLevel: 2, required: true },
    ],
    unlocks: ["mastering-fundamentals", "advanced-stereo-imaging"],
    enablesQuests: ["sonic-balance", "advanced-mixing-techniques"],
    description_detailed:
      "Learn the principles of gain staging, EQ, compression, and time-based effects to create clear, impactful, and balanced mixes. Includes bus processing, automation, and genre-specific considerations.",
    practiceIdeas: [
      "Mix a multi-track song from scratch focusing on volume and panning first.",
      "Experiment with different compression settings on drums and vocals.",
      "Use automation to create dynamic movement and interest in your mix.",
    ],
    realWorldApplications: [
      "Mixing music for commercial release.",
      "Achieving balanced audio for film and TV.",
      "Preparing tracks for live performance.",
    ],
  },
  "workflow-optimization": {
    id: "workflow-optimization",
    name: "Workflow Optimization",
    shortName: "Workflow",
    category: "workflow",
    icon: "⚡",
    color: "#67e8f9",
    description:
      "Streamlining your production process for maximum efficiency and creativity.",
    relevantCharacters: ["producer", "dj", "sound-designer", "vocalist"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Efficient",
        description:
          "Custom keybindings, project templates, and efficient file management.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["interface-navigation-quest"],
        },
        rewards: { title: "Productivity Hacker" },
      },
      {
        level: 2,
        name: "Automated",
        description:
          "Using macros, remote controls, and advanced automation for speed.",
        requirements: {
          experiencePoints: 100,
          requiredQuests: ["piano-roll-foundations"],
        },
        rewards: { title: "Workflow Virtuoso" },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "interface-navigation", minimumLevel: 2, required: true },
    ],
    unlocks: ["preset-mastery", "live-performance-workflow"],
    enablesQuests: ["song-architecture", "clip-launcher-mastery"], // Indirectly enabled
    description_detailed:
      "Develop habits and techniques to accelerate your music production. This includes setting up custom templates, mastering keybindings, utilizing macros, and efficient project organization.",
    practiceIdeas: [
      "Create a custom project template with your favorite instruments, effects, and routing.",
      "Assign macros to frequently used parameters for quick sound design changes.",
      "Organize your sample library and projects for fast access.",
    ],
    realWorldApplications: [
      "Rapid prototyping of musical ideas.",
      "Consistent quality across multiple projects.",
      "Seamless live performance transitions and control.",
    ],
  },
  "vocal-recording": {
    id: "vocal-recording",
    name: "Vocal Recording",
    shortName: "Vocal Capture",
    category: "creative",
    icon: "🎙️",
    color: "#f59e0b",
    description:
      "Specialized techniques for capturing professional-grade vocal performances.",
    relevantCharacters: ["vocalist", "producer"],
    primaryCharacter: "vocalist",
    levels: [
      {
        level: 1,
        name: "Basic",
        description: "Mic selection, placement, and vocal booth acoustics.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["vocal-capture-mastery"],
        },
        rewards: { title: "Vocal Scout" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Advanced monitoring, pre-amp techniques, and session management.",
        requirements: {
          experiencePoints: 200,
          requiredQuests: ["vocal-capture-mastery"],
        },
        rewards: { title: "Vocal Engineer" },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "recording-techniques", minimumLevel: 2, required: true },
    ],
    unlocks: ["vocal-processing", "take-weaving"],
    enablesQuests: ["vocal-capture-mastery", "vocal-chain-masterclass"],
    description_detailed:
      "Focus on the nuances of vocal recording, from choosing the right microphone and optimizing room acoustics to managing vocal sessions and advanced monitoring setups.",
    practiceIdeas: [
      "Record multiple vocalists with different mic types and compare results.",
      "Experiment with different pop filter distances and angles.",
      "Set up a click track and cue mix specifically for a vocalist.",
    ],
    realWorldApplications: [
      "Recording lead and backing vocals for music production.",
      "Capturing voice-overs for commercials and podcasts.",
      "Recording dialogue for film and animation.",
    ],
  },
  "vocal-processing": {
    id: "vocal-processing",
    name: "Vocal Processing",
    shortName: "Vocal FX",
    category: "creative",
    icon: "🗣️",
    color: "#f59e0b",
    description:
      "Applying effects and techniques to enhance vocal performances.",
    relevantCharacters: ["vocalist", "producer"],
    primaryCharacter: "vocalist",
    levels: [
      {
        level: 1,
        name: "Basic",
        description: "Basic EQ, compression, de-essing, and tuning.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["vocal-chain-masterclass"],
        },
        rewards: { title: "Vocal Enhancer" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Creative vocal effects, advanced tuning, and doubling techniques.",
        requirements: {
          experiencePoints: 250,
          requiredQuests: ["vocal-chain-masterclass"],
        },
        rewards: {
          title: "Vocal Virtuoso",
          unlocksSkills: ["pitch-perfection"],
        },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "audio-editing", minimumLevel: 2, required: true },
      { skillId: "effect-processing", minimumLevel: 2, required: true },
    ],
    unlocks: ["pitch-perfection", "vocal-synthesis"],
    enablesQuests: ["vocal-chain-masterclass", "advanced-vocal-techniques"],
    description_detailed:
      "Master the use of EQ, compression, gates, de-essers, and auto-tuning specifically for vocals. Explore creative effects like harmony generation, vocoding, and advanced spatialization.",
    practiceIdeas: [
      "Process a raw vocal recording into a polished, radio-ready sound.",
      "Experiment with vocoders and talkboxes for synthetic vocal effects.",
      "Create realistic vocal doubles and harmonies.",
    ],
    realWorldApplications: [
      "Mixing vocals for any music genre.",
      "Designing unique vocal effects for sound design.",
      "Post-production for dialogue in film and games.",
    ],
  },
  "synthesis-design": {
    id: "synthesis-design",
    name: "Synthesis Design",
    shortName: "Synthesis",
    category: "creative",
    icon: "🔮",
    color: "#8b5cf6",
    description:
      "Creating unique sounds from scratch using various synthesis methods.",
    relevantCharacters: ["sound-designer", "producer"],
    primaryCharacter: "sound-designer",
    levels: [
      {
        level: 1,
        name: "Foundations",
        description: "Basic subtractive synthesis and The Grid fundamentals.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["grid-foundations"],
        },
        rewards: { title: "Synth Apprentice" },
      },
      {
        level: 2,
        name: "Modular",
        description: "Advanced Grid patching, FM, and wavetable synthesis.",
        requirements: {
          experiencePoints: 200,
          requiredQuests: ["synthesis-mastery"],
        },
        rewards: { title: "Synth Alchemist", unlocksSkills: ["sound-design"] },
      },
      {
        level: 3,
        name: "Mastery",
        description:
          "Complex modulation, generative synthesis, and custom module design.",
        requirements: {
          experiencePoints: 450,
          practicalRequirements: [
            "Design a generative drone patch",
            "Create a unique wavetable from audio",
          ],
        },
        rewards: { title: "Sound Weaver", badge: "synthesis-guru" },
      },
    ],
    maxLevel: 3,
    prerequisites: [
      { skillId: "effect-processing", minimumLevel: 2, required: true },
    ],
    unlocks: ["sound-design", "granular-processing"],
    enablesQuests: ["grid-foundations", "synthesis-mastery"],
    description_detailed:
      "Explore subtractive, FM, wavetable, and granular synthesis within Bitwig's Grid. Learn to build custom instruments, effects, and complex modulation systems for unique sound creation.",
    practiceIdeas: [
      "Build a classic pad sound using subtractive synthesis.",
      "Design a percussive FM bass sound.",
      "Create evolving textures using wavetable scanning and modulation.",
    ],
    realWorldApplications: [
      "Creating unique sounds for music production.",
      "Designing sound effects for games and film.",
      "Building custom instruments for live performance.",
    ],
  },
  "beat-making": {
    id: "beat-making",
    name: "Beat Making & Rhythm",
    shortName: "Beat Making",
    category: "creative",
    icon: "🥁",
    color: "#ef4444",
    description: "Crafting compelling rhythmic patterns and grooves.",
    relevantCharacters: ["producer", "dj"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Foundations",
        description:
          "Drum sequencing, basic rhythm theory, and groove creation.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["piano-roll-foundations"],
        },
        rewards: { title: "Rhythm Keeper" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Beat slicing, drum synthesis, and advanced groove quantization.",
        requirements: {
          experiencePoints: 200,
          requiredQuests: ["beat-surgery"],
        },
        rewards: { title: "Groove Alchemist", unlocksSkills: ["sampling"] },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "workflow-optimization", minimumLevel: 1, required: true },
    ],
    unlocks: ["sampling", "advanced-rhythm-design"],
    enablesQuests: ["piano-roll-foundations", "beat-surgery"],
    description_detailed:
      "Learn to program drums using Bitwig's drum machine, create compelling grooves, apply beat slicing techniques, and even synthesize your own drum sounds from scratch.",
    practiceIdeas: [
      "Recreate the drum beat from your favorite song.",
      "Build a custom drum kit using Bitwig's Polymer or Grid.",
      "Experiment with swing and groove settings to add human feel.",
    ],
    realWorldApplications: [
      "Producing electronic music (Hip-Hop, EDM, Techno).",
      "Creating custom drum loops for any genre.",
      "Live drum machine performance.",
    ],
  },
  "song-arrangement": {
    id: "song-arrangement",
    name: "Song Arrangement",
    shortName: "Arrangement",
    category: "creative",
    icon: "📝",
    color: "#8b5cf6",
    description: "Structuring musical ideas into compelling, evolving songs.",
    relevantCharacters: ["producer"],
    primaryCharacter: "producer",
    levels: [
      {
        level: 1,
        name: "Basic",
        description:
          "Understanding song forms (verse, chorus, bridge) and basic transitions.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["song-architecture"],
        },
        rewards: { title: "Structure Builder" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Creating tension/release, energy curves, and creative arrangement techniques.",
        requirements: {
          experiencePoints: 200,
          requiredQuests: ["song-architecture"],
        },
        rewards: {
          title: "Architect of Sound",
          unlocksSkills: ["sound-design"],
        },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "beat-making", minimumLevel: 1, required: true },
      { skillId: "workflow-optimization", minimumLevel: 1, required: true },
    ],
    unlocks: ["sound-design", "mix-preparation"],
    enablesQuests: ["song-architecture", "arrangement-masterclass"],
    description_detailed:
      "Learn to develop musical ideas into full song structures, manage track sections, use automation for dynamic shifts, and build compelling energy curves that captivate your audience.",
    practiceIdeas: [
      "Arrange a 1-minute loop into a 3-minute song with distinct sections.",
      "Experiment with adding and removing elements to build and release tension.",
      "Use automation to evolve sounds and mix elements throughout a song.",
    ],
    realWorldApplications: [
      "Composing original music in any genre.",
      "Arranging covers and remixes.",
      "Creating dynamic scores for film and video.",
    ],
  },
  "live-performance": {
    id: "live-performance",
    name: "Live Performance",
    shortName: "Live Set",
    category: "performance",
    icon: "🎛️",
    color: "#f43f5e",
    description:
      "Preparing and executing dynamic live sets with Bitwig Studio.",
    relevantCharacters: ["dj", "producer"],
    primaryCharacter: "dj",
    levels: [
      {
        level: 1,
        name: "Basic",
        description:
          "Clip Launcher navigation, scene launching, and basic controller mapping.",
        requirements: {
          experiencePoints: 0,
          requiredQuests: ["clip-launcher-mastery"],
        },
        rewards: { title: "Live Operator" },
      },
      {
        level: 2,
        name: "Advanced",
        description:
          "Real-time effects, improvisation, and advanced controller scripting.",
        requirements: {
          experiencePoints: 200,
          requiredQuests: ["realtime-fx-mastery"],
        },
        rewards: { title: "Performance Artist", unlocksSkills: ["dj-mixing"] },
      },
    ],
    maxLevel: 2,
    prerequisites: [
      { skillId: "audio-routing", minimumLevel: 2, required: true },
      { skillId: "workflow-optimization", minimumLevel: 2, required: true },
    ],
    unlocks: ["dj-mixing", "looper-mastery"],
    enablesQuests: ["clip-launcher-mastery", "realtime-fx-mastery"],
    description_detailed:
      "Master Bitwig's Clip Launcher for dynamic scene and clip triggering. Learn to use real-time effects, MIDI controllers, and improvisation techniques to create engaging live performances.",
    practiceIdeas: [
      "Prepare a 15-minute live set using your own tracks or loops.",
      "Practice launching clips and scenes in time with a metronome.",
      "Map a MIDI controller to control effects and instrument parameters in real-time.",
    ],
    realWorldApplications: [
      "Performing electronic music live on stage.",
      "Improvising and jamming with other musicians.",
      "Creating dynamic presentations and sound installations.",
    ],
  },
};

// ============================================================================
// QUEST DEFINITIONS
// ============================================================================

export const quests: Record<QuestId, Quest> = {
  // Foundation Quests (accessible to all)
  "linux-audio-setup": {
    id: "linux-audio-setup",
    name: "Linux Audio Mastery",
    subtitle: "Taming the Audio Beast",
    category: "foundation",
    icon: "🔧",
    difficulty: 2,
    estimatedDuration: 90,
    flavorText:
      "Before you can sculpt sound, you must master the forge itself. Linux audio awaits your command.",
    description:
      "Configure PipeWire/JACK for professional low-latency audio production.",
    skillsAwarded: [
      {
        skillId: "linux-audio-basics",
        experiencePoints: 200,
        bonusConditions: [{ condition: "Achieve <5ms latency", bonusXP: 50 }],
      },
      { skillId: "interface-navigation", experiencePoints: 50 }, // Secondary skill development
    ],
    skillsRequired: [], // No skills needed for this foundation quest
    prerequisiteQuests: [],
    unlocksQuests: ["interface-navigation-quest", "recording-basics"],
    stages: [
      {
        id: "audio-drivers-comparison",
        title: "Understanding Linux Audio Drivers",
        duration: 20,
        order: 1,
        content: {
          type: "mixed",
          text: `# Linux Audio Architecture

Linux provides multiple audio systems, each with different strengths:

## ALSA (Advanced Linux Sound Architecture)
- Low-level kernel interface
- Direct hardware access
- Minimal latency but complex configuration

## PulseAudio
- User-space audio server
- Easy desktop audio management
- Higher latency, not ideal for music production

## JACK (JACK Audio Connection Kit)
- Professional low-latency audio server
- Flexible routing between applications
- Industry standard for Linux audio production

## PipeWire
- Modern replacement for PulseAudio
- JACK compatibility with easier setup
- Best of both worlds for most users`,
          media: [
            {
              type: "image",
              url: "/linux-audio-stack-diagram.png",
              alt: "Linux Audio Stack Diagram",
              caption: "Linux Audio Architecture Overview",
            },
          ],
          interactive: [
            {
              type: "checklist",
              id: "audio-system-checklist",
              config: {
                title: "Audio System Knowledge Check",
                items: [
                  { id: "alsa", text: "I understand what ALSA provides" },
                  { id: "pulseaudio", text: "I know when to use PulseAudio" },
                  {
                    id: "jack",
                    text: "I understand JACK's professional features",
                  },
                  { id: "pipewire", text: "I know PipeWire's advantages" },
                ],
              },
            },
          ],
        },
        challenge: {
          id: "driver-identification",
          title: "Identify Your Current Audio System",
          description:
            "Check which audio system is currently running on your Linux machine",
          hint: "Use `systemctl --user status pipewire` or `ps aux | grep jack` to check",
          type: "analysis",
          completionPrompt:
            "Have you identified your current audio system and understand the differences?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: [
            "Complete driver identification challenge",
            "Complete interactive checklist",
          ],
        },
      },
      {
        id: "pipewire-setup",
        title: "PipeWire Configuration",
        duration: 35,
        order: 2,
        content: {
          type: "mixed",
          text: `# Setting Up PipeWire for Music Production

PipeWire is the modern solution for professional Linux audio.

## Installation and Verification
Most modern distributions include PipeWire by default.

## Configuration Files
- \`~/.config/pipewire/pipewire.conf\` - Main configuration
- \`~/.config/pipewire/pipewire-pulse.conf\` - PulseAudio compatibility

## Real-time Setup
Ensure proper permissions and limits for optimal performance.`,
          codeBlocks: [
            {
              language: "bash",
              code: `# Check PipeWire status
systemctl --user status pipewire

# Restart PipeWire if needed
systemctl --user restart pipewire

# Add user to audio group
sudo usermod -a -G audio $USER`,
              caption: "PipeWire Management Commands",
            },
          ],
        },
        challenge: {
          id: "pipewire-configuration",
          title: "Configure PipeWire for Low Latency",
          description:
            "Set up PipeWire with optimal settings for music production",
          hint: "Focus on buffer size and sample rate settings for your audio interface",
          type: "practice",
          completionPrompt:
            "Have you successfully configured PipeWire and verified low-latency operation?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete PipeWire configuration challenge"],
        },
      },
    ],
    hashtags: [
      "#LinuxAudioSetup",
      "#BitwigFoundation",
      "#BitwigPipeWire",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Just mastered Linux audio setup! ⚡🔧 PipeWire running smooth with <10ms latency. Ready for serious production!",
      progressMessage:
        "Deep diving into Linux audio drivers today 🔧 Learning the differences between ALSA, JACK, and PipeWire!",
    },
    resources: [
      {
        type: "external-link",
        title: "PipeWire Official Documentation",
        url: "https://pipewire.org/documentation.html",
        description: "Complete PipeWire setup and configuration guide",
      },
    ],
    tags: ["linux", "audio", "pipewire", "setup"],
    estimatedRepeatability: "practice-recommended",
  },
  "interface-navigation-quest": {
    id: "interface-navigation-quest",
    name: "Interface Navigation",
    subtitle: "Mastering the Control Room",
    category: "foundation",
    icon: "🗺️",
    difficulty: 1,
    estimatedDuration: 45,
    flavorText:
      "Every master must know their tools. Navigate the pathways of creation with confidence.",
    description: "Master Bitwig's unique panel system and workflow concepts.",
    skillsAwarded: [
      { skillId: "interface-navigation", experiencePoints: 100 },
      { skillId: "workflow-optimization", experiencePoints: 25 },
    ],
    skillsRequired: [
      { skillId: "linux-audio-basics", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["linux-audio-setup"],
    unlocksQuests: ["recording-basics", "editing-fundamentals"],
    stages: [
      {
        id: "panel-system-overview",
        title: "Panel System Overview",
        duration: 15,
        order: 1,
        content: {
          type: "mixed",
          text: `# Bitwig's Revolutionary Panel System

Bitwig Studio breaks away from traditional DAW layouts with its flexible panel system.

## The Three Main Views
- **Arrange View**: Linear timeline for song arrangement
- **Mix View**: Traditional mixer console layout
- **Edit View**: Detailed editing of clips and devices

## Panel Flexibility
- Panels can be docked, undocked, and resized
- Create custom layouts for different workflows
- Save and recall workspace configurations

## Key Concepts
- **Clips**: Container for audio or MIDI data
- **Events**: Individual audio regions or MIDI notes
- **Devices**: Instruments and effects
- **Browser**: Central hub for all content`,
          media: [
            {
              type: "image",
              url: "/tutorials/bitwig-panels.png",
              alt: "Bitwig Panel System",
              caption: "The flexible panel system in action",
            },
          ],
        },
        challenge: {
          id: "panel-navigation",
          title: "Navigate Between All Three Views",
          description:
            "Switch between Arrange, Mix, and Edit views and identify their key features",
          hint: "Use F1, F2, F3 keys or the view buttons in the top toolbar",
          type: "practice",
          completionPrompt:
            "Can you quickly switch between all three main views and understand their purposes?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete panel navigation challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigInterface",
      "#BitwigWorkflow",
      "#BitwigFoundation",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Mastered Bitwig's interface! 🗺️✨ The panel system is so flexible - already customizing my workflow!",
      progressMessage:
        "Learning Bitwig's unique interface today 🗺️ The panel system is revolutionary!",
    },
    resources: [
      {
        type: "external-link",
        title: "Bitwig Studio Manual - Interface",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Official interface documentation",
      },
    ],
    tags: ["interface", "workflow", "navigation"],
    estimatedRepeatability: "one-time",
  },
  "recording-basics": {
    id: "recording-basics",
    name: "Recording Essentials",
    subtitle: "Capturing Sound",
    category: "foundation",
    icon: "📹",
    difficulty: 2,
    estimatedDuration: 75,
    flavorText:
      "The first step in any musical journey is capturing the spark of inspiration.",
    description:
      "Master audio and MIDI recording with proper levels and monitoring.",
    skillsAwarded: [
      { skillId: "recording-techniques", experiencePoints: 150 },
      { skillId: "audio-routing", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "interface-navigation", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["interface-navigation-quest"],
    unlocksQuests: ["editing-fundamentals", "basic-effect-chains"],
    stages: [
      {
        id: "input-setup",
        title: "Input Setup and Monitoring",
        duration: 20,
        order: 1,
        content: {
          type: "mixed",
          text: `# Setting Up Your Recording Chain

Proper input setup is crucial for professional recordings.

## Audio Interface Configuration
- Select your audio interface in Bitwig's settings
- Configure input and output routing
- Set appropriate buffer sizes for low latency

## Input Monitoring
- **Direct Monitoring**: Zero-latency monitoring through interface
- **Software Monitoring**: Monitor through Bitwig with effects
- **Hybrid Approach**: Combine both for optimal workflow

## Gain Staging
- Set input levels to peak around -12dB to -6dB
- Leave headroom for processing and mixing
- Use the input meters to monitor levels`,
          media: [
            {
              type: "image",
              url: "/tutorials/recording-setup.png",
              alt: "Recording Setup",
              caption: "Proper recording chain configuration",
            },
          ],
        },
        challenge: {
          id: "recording-setup",
          title: "Configure Recording Setup",
          description:
            "Set up your audio interface and record a test signal with proper levels",
          hint: "Aim for peaks between -12dB and -6dB for optimal headroom",
          type: "practice",
          completionPrompt:
            "Have you successfully recorded audio with proper levels and monitoring?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete recording setup challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigRecording",
      "#BitwigFoundation",
      "#BitwigAudio",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Nailed recording basics in Bitwig! 📹🎵 Clean signals, proper levels, zero-latency monitoring - ready to capture inspiration!",
      progressMessage:
        "Learning recording fundamentals today 📹 Getting those input levels just right!",
    },
    resources: [
      {
        type: "external-link",
        title: "Recording Best Practices",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Official recording documentation",
      },
    ],
    tags: ["recording", "audio", "midi"],
    estimatedRepeatability: "practice-recommended",
  },
  "editing-fundamentals": {
    id: "editing-fundamentals",
    name: "Editing Fundamentals",
    subtitle: "Shaping Your Sound",
    category: "foundation",
    icon: "✂️",
    difficulty: 2,
    estimatedDuration: 60,
    flavorText:
      "Raw recordings are like rough stones - editing reveals their true brilliance.",
    description:
      "Master audio and MIDI editing with precision and musical sensitivity.",
    skillsAwarded: [
      { skillId: "audio-editing", experiencePoints: 150 },
      { skillId: "workflow-optimization", experiencePoints: 25 },
    ],
    skillsRequired: [
      { skillId: "interface-navigation", minimumLevel: 1, required: true },
      { skillId: "recording-techniques", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["interface-navigation-quest", "recording-basics"],
    unlocksQuests: ["basic-effect-chains"],
    stages: [
      {
        id: "audio-event-editing",
        title: "Audio Event Editing",
        duration: 25,
        order: 1,
        content: {
          type: "mixed",
          text: `# Precision Audio Editing

Bitwig provides powerful tools for shaping your audio events.

## Basic Operations
- **Cut (X)**: Split events at playhead position
- **Copy/Paste (Ctrl+C/V)**: Duplicate events and regions
- **Fade Tool (F)**: Create smooth transitions

## Advanced Techniques
- **Time Stretching**: Change duration without affecting pitch
- **Pitch Shifting**: Transpose without changing timing
- **Reverse**: Create reverse effects and transitions

## Non-Destructive Editing
- All edits preserve original audio files
- Multiple undo levels available
- Event-level vs clip-level editing`,
          media: [
            {
              type: "image",
              url: "/tutorials/audio-editing.png",
              alt: "Audio Editing Tools",
              caption: "Bitwig's comprehensive audio editing toolkit",
            },
          ],
        },
        challenge: {
          id: "audio-editing-practice",
          title: "Edit Audio with Precision",
          description:
            "Take a recorded audio clip and edit it with cuts, fades, and time stretching",
          hint: "Use the fade tool to create smooth transitions between edits",
          type: "practice",
          completionPrompt:
            "Have you successfully edited audio events with clean transitions?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete audio editing practice challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigEditing",
      "#BitwigAudio",
      "#BitwigFoundation",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Mastered audio editing in Bitwig! ✂️🎵 Clean cuts, smooth fades, perfect timing - the raw recordings are coming alive!",
      progressMessage:
        "Diving deep into audio editing today ✂️ Learning to shape sound with precision!",
    },
    resources: [
      {
        type: "external-link",
        title: "Audio Editing Guide",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Comprehensive editing documentation",
      },
    ],
    tags: ["editing", "audio", "midi"],
    estimatedRepeatability: "practice-recommended",
  },
  "basic-effect-chains": {
    id: "basic-effect-chains",
    name: "Basic Effect Chains",
    subtitle: "First Steps in Sound Design",
    category: "foundation",
    icon: "🔗",
    difficulty: 3,
    estimatedDuration: 90,
    flavorText:
      "Effects are the colors on your sonic palette. Learn to paint with sound.",
    description: "Build essential effect chains and understand signal routing.",
    skillsAwarded: [
      { skillId: "effect-processing", experiencePoints: 200 },
      { skillId: "audio-routing", experiencePoints: 100 },
    ],
    skillsRequired: [
      { skillId: "recording-techniques", minimumLevel: 1, required: true },
      { skillId: "audio-editing", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["recording-basics", "editing-fundamentals"],
    unlocksQuests: [
      "grid-foundations",
      "vocal-capture-mastery",
      "clip-launcher-mastery",
      "piano-roll-foundations",
    ], // Leads to character paths
    stages: [
      {
        id: "essential-effects",
        title: "Essential Effects Overview",
        duration: 35,
        order: 1,
        content: {
          type: "mixed",
          text: `# The Foundation of Sound Processing

Every producer needs to master these essential effects.

## EQ+ (Equalizer)
- Shape frequency content
- Remove unwanted resonances
- Enhance musical elements
- High-pass, low-pass, and bell filters

## Compressor
- Control dynamics and punch
- Even out level variations
- Add sustain and presence
- Attack, release, ratio, and threshold

## Reverb
- Add space and dimension
- Create depth and atmosphere
- Room, hall, and plate algorithms
- Pre-delay, decay, and damping

## Delay
- Create echoes and rhythmic patterns
- Sync to tempo or free-running
- Feedback and filtering options
- Stereo and ping-pong modes`,
          media: [
            {
              type: "image",
              url: "/essential-audio-effects-eq-compressor-reverb-delay.png",
              alt: "Essential Effects",
              caption: "The core effects every producer should master",
            },
          ],
        },
        challenge: {
          id: "effect-identification",
          title: "Identify Essential Effects",
          description: "Locate and load each essential effect in Bitwig Studio",
          hint: "Look in the device browser under Audio Effects",
          type: "practice",
          completionPrompt:
            "Have you found and loaded EQ+, Compressor, Reverb, and Delay?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete effect identification challenge"],
        },
      },
      {
        id: "signal-routing",
        title: "Signal Routing Fundamentals",
        duration: 30,
        order: 2,
        content: {
          type: "mixed",
          text: `# Understanding Signal Flow

How audio moves through your effect chains determines the final sound.

## Serial Processing
- Effects process audio one after another
- Order matters significantly
- Each effect affects the next in line

## Parallel Processing
- Split signal to process simultaneously
- Blend processed and dry signals
- Useful for compression and reverb

## Send/Return Setup
- Send audio to shared effect processors
- Multiple tracks can use same reverb
- More CPU efficient for shared effects

## Pre vs Post Fader
- Pre-fader: effect level independent of track volume
- Post-fader: effect follows track volume changes
- Critical for proper mix balance`,
          media: [
            {
              type: "image",
              url: "/audio-signal-routing-diagram-showing-serial-and-pa.png",
              alt: "Signal Routing Diagram",
              caption: "Serial vs Parallel signal processing",
            },
          ],
        },
        challenge: {
          id: "routing-setup",
          title: "Set Up Send/Return Chain",
          description:
            "Create a send/return setup with reverb that multiple tracks can use",
          hint: "Use the Send device and create a return track with reverb",
          type: "practice",
          completionPrompt:
            "Have you created a working send/return setup with shared reverb?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete routing setup challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigEffects",
      "#BitwigMixing",
      "#BitwigFoundation",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Built my first effect chains in Bitwig! 🔗✨ EQ, compression, reverb - the foundation is solid. Ready for character specialization!",
      progressMessage:
        "Learning effect chains today 🔗 EQ, compressor, reverb - building the sonic foundation!",
    },
    resources: [
      {
        type: "external-link",
        title: "Effects Processing Guide",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete effects documentation",
      },
    ],
    tags: ["effects", "mixing", "routing", "sound-design"],
    estimatedRepeatability: "practice-recommended",
  },

  // Character Path Quests: Sound Designer
  "grid-foundations": {
    id: "grid-foundations",
    name: "Grid Foundations",
    subtitle: "Enter the Modular Realm",
    category: "character-path",
    characterId: "sound-designer",
    icon: "🔮",
    difficulty: 4,
    estimatedDuration: 120,
    flavorText:
      "The Grid awaits, Alchemist. Here, sound becomes malleable matter, ready for your transformation.",
    description:
      "Master modular synthesis concepts and build your first custom instrument in The Grid.",
    skillsAwarded: [
      { skillId: "synthesis-design", experiencePoints: 300 },
      { skillId: "audio-routing", experiencePoints: 75 },
    ],
    skillsRequired: [
      { skillId: "basic-effect-chains", minimumLevel: 1, required: true }, // Ensure basic effects knowledge
    ],
    prerequisiteQuests: ["basic-effect-chains"],
    unlocksQuests: ["synthesis-mastery", "effects-wizardry"],
    stages: [
      {
        id: "grid-interface",
        title: "Grid Interface Mastery",
        duration: 30,
        order: 1,
        content: {
          type: "mixed",
          text: `# Welcome to The Grid

The Grid is Bitwig's modular environment where you can build custom instruments and effects.

## Interface Overview
- **Module Browser**: All available modules organized by category
- **Patch Area**: Where you connect modules together
- **I/O Panel**: Inputs and outputs to the outside world
- **Preset Browser**: Save and load your creations

## Core Concepts
- **Modules**: Individual processing units (oscillators, filters, etc.)
- **Cables**: Connect module outputs to inputs
- **Audio Rate**: Full bandwidth audio signals (red cables)
- **Control Rate**: Slower modulation signals (blue cables)

## Navigation
- Right-click to add modules
- Drag to create connections
- Double-click cables to add gain/attenuation
- Use spacebar to play/stop for testing`,
          media: [
            {
              type: "image",
              url: "/bitwig-grid-interface-showing-modules-browser-and-.png",
              alt: "Grid Interface",
              caption: "The Grid's modular synthesis environment",
            },
          ],
        },
        challenge: {
          id: "grid-navigation",
          title: "Navigate The Grid",
          description:
            "Open The Grid, add an oscillator module, and connect it to the output",
          hint: "Right-click in the patch area, find Oscillator in the browser, then drag from its output to Audio Out",
          type: "practice",
          completionPrompt:
            "Can you hear the oscillator playing through The Grid?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete grid navigation challenge"],
        },
      },
      {
        id: "first-synthesizer",
        title: "Building Your First Synthesizer",
        duration: 45,
        order: 2,
        content: {
          type: "mixed",
          text: `# Creating a Subtractive Synthesizer

Build the classic synthesizer architecture: Oscillator → Filter → Amplifier.

## Oscillator Setup
- Choose waveform (saw, square, sine, triangle)
- Set frequency tracking to keyboard
- Add pitch modulation input

## Filter Configuration
- Low-pass filter for classic subtractive sound
- Connect cutoff to modulation sources
- Adjust resonance for character

## Amplifier Stage
- Control overall volume
- Connect to envelope for note shaping
- Add velocity sensitivity

## Envelope Generator
- ADSR (Attack, Decay, Sustain, Release)
- Shape the volume over time
- Connect to filter cutoff for movement`,
          codeBlocks: [
            {
              language: "text",
              code: `Basic Synthesizer Signal Flow:
MIDI In → Oscillator → Filter → Amplifier → Audio Out
            ↑           ↑         ↑
        Envelope → Envelope → Envelope
        (Pitch)    (Filter)   (Volume)`,
              caption: "Classic Subtractive Synthesis Architecture",
            },
          ],
        },
        challenge: {
          id: "build-synthesizer",
          title: "Build Complete Subtractive Synthesizer",
          description:
            "Create a working synthesizer with oscillator, filter, amplifier, and envelope",
          hint: "Connect MIDI input to oscillator frequency, and envelope to both filter and amplifier",
          type: "creation",
          completionPrompt:
            "Does your synthesizer respond to MIDI notes with proper envelope shaping?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete build synthesizer challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigAlchemist",
      "#BitwigGrid",
      "#BitwigSynthesis",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Just built my first synthesizer in The Grid! 🔮⚗️ Oscillator → Filter → Amplifier with LFO modulation. The Alchemist path begins!",
      progressMessage:
        "Entering The Grid today 🔮 Learning modular synthesis concepts and building custom instruments!",
    },
    resources: [
      {
        type: "external-link",
        title: "The Grid Documentation",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete Grid reference and tutorials",
      },
    ],
    tags: ["grid", "synthesis", "modular", "sound-design"],
    estimatedRepeatability: "practice-recommended",
  },
  "synthesis-mastery": {
    id: "synthesis-mastery",
    name: "Synthesis Mastery",
    subtitle: "Mastering the Elements",
    category: "character-path",
    characterId: "sound-designer",
    icon: "⚗️",
    difficulty: 5,
    estimatedDuration: 180,
    flavorText:
      "The elements of sound bend to your will. Master all forms of synthesis, from subtractive to spectral.",
    description:
      "Master subtractive, FM, and wavetable synthesis with complex modulation systems.",
    skillsAwarded: [
      { skillId: "synthesis-design", experiencePoints: 400 },
      { skillId: "effect-processing", experiencePoints: 100 },
    ],
    skillsRequired: [
      { skillId: "synthesis-design", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["grid-foundations"],
    unlocksQuests: ["effects-wizardry", "sample-alchemy"],
    stages: [
      {
        id: "subtractive-synthesis",
        title: "Subtractive Synthesis Deep Dive",
        duration: 45,
        order: 1,
        content: {
          type: "mixed",
          text: `# The Art of Subtractive Synthesis

Remove frequencies to sculpt your sound from rich harmonic sources.

## Oscillator Waveforms
- **Sawtooth**: Rich in harmonics, bright and buzzy
- **Square**: Hollow sound, odd harmonics only
- **Triangle**: Soft, flute-like, fewer harmonics
- **Sine**: Pure tone, no harmonics

## Filter Types and Characteristics
- **Low-pass**: Removes high frequencies, most common
- **High-pass**: Removes low frequencies, thins sound
- **Band-pass**: Allows only middle frequencies through
- **Notch**: Removes specific frequency band

## Advanced Filter Techniques
- **Resonance**: Emphasizes cutoff frequency
- **Drive**: Adds harmonic distortion
- **Filter FM**: Modulate cutoff at audio rate
- **Multi-mode**: Switch between filter types`,
          media: [
            {
              type: "image",
              url: "/oscillator-waveforms-and-filter-frequency-response.png",
              alt: "Waveforms and Filters",
              caption: "Oscillator waveforms and filter frequency responses",
            },
          ],
        },
        challenge: {
          id: "subtractive-patch",
          title: "Create Expressive Subtractive Patch",
          description:
            "Build a subtractive synthesizer with multiple oscillators and complex filter modulation",
          hint: "Try detuning oscillators slightly and using envelope + LFO on filter cutoff",
          type: "creation",
          completionPrompt:
            "Does your patch have rich harmonic movement and expressive filter sweeps?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete subtractive patch challenge"],
        },
      },
      {
        id: "fm-synthesis",
        title: "FM Synthesis Mastery",
        duration: 60,
        order: 2,
        content: {
          type: "mixed",
          text: `# Frequency Modulation Synthesis

Use one oscillator to modulate another's frequency for complex, evolving timbres.

## FM Fundamentals
- **Carrier**: The oscillator you hear
- **Modulator**: The oscillator doing the modulating
- **Modulation Index**: How much FM is applied
- **Ratio**: Frequency relationship between carrier and modulator

## Harmonic vs Inharmonic Ratios
- **Integer ratios** (1:1, 2:1, 3:2): Musical, harmonic sounds
- **Non-integer ratios** (1.414:1, π:1): Metallic, bell-like timbres
- **Complex ratios**: Noisy, chaotic textures

## Advanced FM Techniques
- **Multiple operators**: Chain modulators for complexity
- **Feedback**: Modulator modulates itself
- **Cross-modulation**: Operators modulate each other
- **Envelope control**: Shape modulation over time`,
          codeBlocks: [
            {
              language: "text",
              code: `Classic FM Algorithms:
1. Simple FM: Modulator → Carrier
2. Double FM: Mod1 → Mod2 → Carrier
3. Parallel: Mod1 → Carrier ← Mod2
4. Feedback: Carrier → Self + Output`,
              caption: "Common FM synthesis configurations",
            },
          ],
        },
        challenge: {
          id: "fm-patch",
          title: "Create Complex FM Patch",
          description:
            "Build an FM synthesizer with multiple operators and time-varying modulation",
          hint: "Start with simple 2-operator FM, then add complexity with envelopes on modulation depth",
          type: "creation",
          completionPrompt:
            "Does your FM patch create evolving, complex timbres that change over time?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete FM patch challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigAlchemist",
      "#BitwigSynthesis",
      "#BitwigSoundDesign",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Mastered all synthesis types! ⚗️🔮 Subtractive, FM, wavetable - the Alchemist's arsenal is complete. Complex modulation systems unlocked!",
      progressMessage:
        "Deep diving into synthesis mastery today ⚗️ FM, wavetables, complex modulation - sound alchemy in progress!",
    },
    resources: [
      {
        type: "external-link",
        title: "Synthesis Fundamentals",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete synthesis documentation and tutorials",
      },
    ],
    tags: ["synthesis", "fm", "wavetable", "modular"],
    estimatedRepeatability: "practice-recommended",
  },
  "effects-wizardry": {
    id: "effects-wizardry",
    name: "Effects Wizardry",
    subtitle: "Transforming Reality",
    category: "character-path",
    characterId: "sound-designer",
    icon: "✨",
    difficulty: 4,
    estimatedDuration: 150,
    flavorText:
      "Reality bends to your sonic will. Transform the mundane into the extraordinary through effects mastery.",
    description:
      "Master granular and spectral processing, create movement with modulated effects.",
    skillsAwarded: [
      { skillId: "effect-processing", experiencePoints: 350 },
      { skillId: "synthesis-design", experiencePoints: 100 },
    ],
    skillsRequired: [
      { skillId: "synthesis-design", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["grid-foundations"],
    unlocksQuests: ["sample-alchemy", "preset-mastery"],
    stages: [
      {
        id: "granular-processing",
        title: "Granular Processing Mastery",
        duration: 40,
        order: 1,
        content: {
          type: "mixed",
          text: `# The Art of Granular Processing

Break audio into tiny grains and reconstruct it in impossible ways.

## Granular Fundamentals
- **Grain size**: Duration of individual audio fragments (1-100ms)
- **Grain density**: How many grains play simultaneously
- **Position**: Where in the source audio grains are taken from
- **Pitch**: Transpose grains independently of time

## Creative Applications
- **Time stretching**: Extreme tempo changes without pitch shift
- **Texture creation**: Transform any sound into atmospheric pads
- **Reverse granulation**: Grains play backwards while moving forward
- **Grain clouds**: Random positioning for organic textures

## Advanced Techniques
- **Multi-source granulation**: Blend multiple audio sources
- **Envelope shaping**: Control grain attack and decay
- **Spatial distribution**: Pan grains across stereo field
- **Modulated parameters**: Animate grain properties over time`,
          media: [
            {
              type: "image",
              url: "/granular-synthesis-visualization-showing-audio-gra.png",
              alt: "Granular Processing",
              caption: "Visualizing granular audio processing",
            },
          ],
        },
        challenge: {
          id: "granular-texture",
          title: "Create Granular Texture",
          description:
            "Transform a simple recording into three completely different granular textures",
          hint: "Try different grain sizes, densities, and position modulation for varied results",
          type: "creation",
          completionPrompt:
            "Have you created three distinct textures from the same source material?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete granular texture challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigAlchemist",
      "#BitwigEffects",
      "#BitwigGrid",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Effects wizardry mastered! ✨⚗️ Granular processing, spectral manipulation - reality is now malleable. The Alchemist's power grows!",
      progressMessage:
        "Diving into effects wizardry today ✨ Granular processing and spectral magic - transforming reality through sound!",
    },
    resources: [
      {
        type: "external-link",
        title: "Advanced Effects Processing",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete effects documentation",
      },
    ],
    tags: ["effects", "granular", "spectral", "sound-design"],
    estimatedRepeatability: "practice-recommended",
  },

  // Character Path Quests: Vocalist
  "vocal-capture-mastery": {
    id: "vocal-capture-mastery",
    name: "Vocal Capture Mastery",
    subtitle: "Recording the Human Voice",
    category: "character-path",
    characterId: "vocalist",
    icon: "🎙️",
    difficulty: 3,
    estimatedDuration: 120,
    flavorText:
      "The voice is the most intimate instrument. Capture its essence with precision and artistry.",
    description:
      "Master microphone techniques, recording chains, and vocal session management.",
    skillsAwarded: [
      { skillId: "vocal-recording", experiencePoints: 300 },
      { skillId: "recording-techniques", experiencePoints: 100 },
    ],
    skillsRequired: [
      { skillId: "recording-techniques", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["basic-effect-chains"],
    unlocksQuests: [
      "take-weaving",
      "pitch-perfection",
      "vocal-chain-masterclass",
    ],
    stages: [
      {
        id: "microphone-fundamentals",
        title: "Microphone Selection and Placement",
        duration: 35,
        order: 1,
        content: {
          type: "mixed",
          text: `# Capturing the Voice

The microphone is your first and most critical tool in vocal recording.

## Microphone Types
- **Dynamic**: Robust, handles high SPL, less sensitive to room
- **Condenser**: Detailed, sensitive, requires phantom power
- **Ribbon**: Warm, vintage character, fragile but musical
- **USB**: Convenient but limited professional applications

## Polar Patterns
- **Cardioid**: Heart-shaped, rejects rear sound
- **Omnidirectional**: Picks up sound from all directions
- **Figure-8**: Front and back, rejects sides
- **Supercardioid**: Tighter pattern, some rear pickup

## Placement Techniques
- **Distance**: 6-12 inches for most vocals
- **Angle**: Slightly off-axis to reduce plosives
- **Height**: At mouth level or slightly above
- **Pop filter**: Essential for plosive control`,
          media: [
            {
              type: "image",
              url: "/microphone-types-and-polar-patterns-diagram-for-vo.png",
              alt: "Microphone Fundamentals",
              caption:
                "Microphone types and polar patterns for vocal recording",
            },
          ],
        },
        challenge: {
          id: "mic-setup",
          title: "Optimize Microphone Setup",
          description:
            "Set up your microphone with proper placement and pop filter for vocal recording",
          hint: "Position 6-8 inches away, slightly off-axis, with pop filter between mic and mouth",
          type: "practice",
          completionPrompt:
            "Is your microphone positioned for clear vocal capture without plosives?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete mic setup challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigBard",
      "#BitwigVocals",
      "#BitwigRecording",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Vocal capture mastery achieved! 🎙️🎤 Perfect mic placement, clean recording chain - the Bard's voice is ready to soar!",
      progressMessage:
        "Mastering vocal recording today 🎙️ Learning microphone techniques and recording chain optimization!",
    },
    resources: [
      {
        type: "external-link",
        title: "Vocal Recording Guide",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete vocal recording documentation",
      },
    ],
    tags: ["vocals", "recording", "microphone"],
    estimatedRepeatability: "practice-recommended",
  },
  "vocal-chain-masterclass": {
    id: "vocal-chain-masterclass",
    name: "Complete Vocal Production Chain",
    subtitle: "From Recording to Polish",
    category: "character-path",
    icon: "🎤",
    difficulty: 4,
    estimatedDuration: 180, // 3 hours
    flavorText:
      "The voice is the most intimate instrument. Master every step from capture to final polish.",
    description:
      "Learn complete vocal production workflow: recording, editing, processing, and mixing.",
    skillsAwarded: [
      { skillId: "vocal-recording", experiencePoints: 200 },
      { skillId: "audio-editing", experiencePoints: 150 },
      { skillId: "audio-routing", experiencePoints: 100 },
      { skillId: "effect-processing", experiencePoints: 175 },
      { skillId: "mixing-techniques", experiencePoints: 150 },
      {
        skillId: "workflow-optimization",
        experiencePoints: 75,
        bonusConditions: [
          { condition: "Complete under 2.5 hours", bonusXP: 25 },
          { condition: "Create custom device chain preset", bonusXP: 50 },
        ],
      },
    ],
    skillsRequired: [
      { skillId: "recording-techniques", minimumLevel: 2, required: true },
      { skillId: "interface-navigation", minimumLevel: 2, required: true },
      { skillId: "audio-routing", minimumLevel: 1, required: false }, // recommended
      { skillId: "effect-processing", minimumLevel: 1, required: true },
      { skillId: "audio-editing", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["vocal-capture-mastery", "basic-effect-chains"],
    unlocksQuests: ["advanced-vocal-techniques", "live-vocal-performance"],
    stages: [
      {
        id: "vocal-recording-setup",
        title: "Professional Vocal Recording Setup",
        duration: 45,
        order: 1,
        content: {
          type: "mixed",
          text: `# Setting Up for Vocal Excellence

Create the optimal environment for capturing the human voice.

## Recording Chain Optimization
- **Input gain staging**: Peak at -12dB to -6dB
- **Monitoring setup**: Zero-latency direct monitoring
- **Room acoustics**: Minimize reflections and noise
- **Microphone selection**: Match mic to voice and style

## Technical Considerations
- **Buffer settings**: Balance latency vs stability
- **Sample rate**: 48kHz for professional work
- **Bit depth**: 24-bit minimum for headroom
- **File organization**: Consistent naming and structure`,
          media: [
            {
              type: "image",
              url: "/vocal-recording-chain-setup.png",
              alt: "Vocal Recording Chain",
              caption: "Professional vocal recording signal chain",
            },
          ],
        },
        challenge: {
          id: "vocal-recording-chain",
          title: "Set Up Complete Vocal Recording Chain",
          description:
            "Configure input, monitoring, and recording parameters for professional vocal capture",
          hint: "Pay attention to gain staging, monitoring latency, and room acoustics",
          type: "practice",
          completionPrompt:
            "Is your vocal recording chain optimized for professional results?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete vocal recording chain challenge"],
        },
      },
    ],
    hashtags: ["#BitwigVocals", "#VocalProduction", "#BitwigBard"],
    socialTemplate: {
      completionMessage:
        "Just completed the Vocal Production Masterclass! 🎤✨ From recording to final polish - ready to make voices shine!",
      progressMessage:
        "Deep in vocal production workflow training 🎤 Learning recording, editing, and processing techniques!",
    },
    resources: [],
    tags: ["vocals", "recording", "mixing", "workflow"],
    estimatedRepeatability: "practice-recommended",
  },
  "take-weaving": {
    id: "take-weaving",
    name: "Take Weaving & Comping",
    subtitle: "Crafting the Perfect Performance",
    category: "character-path",
    characterId: "vocalist",
    icon: "🧵",
    difficulty: 3,
    estimatedDuration: 90,
    flavorText:
      "From many takes, one perfect performance emerges. Weave the best moments into a seamless whole.",
    description:
      "Master non-destructive comping, precise vocal editing, and seamless transitions between takes.",
    skillsAwarded: [
      { skillId: "audio-editing", experiencePoints: 250 },
      { skillId: "vocal-recording", experiencePoints: 100 },
      { skillId: "workflow-optimization", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "vocal-recording", minimumLevel: 1, required: true },
      { skillId: "audio-editing", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["vocal-capture-mastery", "editing-fundamentals"],
    unlocksQuests: ["pitch-perfection", "vocal-chain-masterclass"],
    stages: [
      {
        id: "comping-fundamentals",
        title: "Non-Destructive Comping",
        duration: 30,
        order: 1,
        content: {
          type: "mixed",
          text: `# Crafting the Perfect Take

Comping allows you to combine the best parts of multiple performances into one ideal track.

## The Power of Takes
- Record multiple takes into a single clip
- Easily switch between different sections
- Audition takes in context

## Comping Workflow in Bitwig
- Use the comping tool to select optimal segments
- Automatic crossfades for smooth transitions
- Consolidate takes for final editing

## Tips for Effective Comping
- Focus on phrasing and emotional delivery
- Listen for consistency in tone and pitch
- Don't be afraid to experiment and combine unexpected segments`,
        },
        challenge: {
          id: "comping-challenge",
          title: "Comp a Vocal Performance",
          description:
            "Record at least 3 takes of a short vocal phrase and create a perfect composite take.",
          hint: "Pay attention to smooth transitions between different takes using crossfades.",
          type: "creation",
          completionPrompt:
            "Have you successfully comped a seamless vocal performance?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete comping challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigBard",
      "#BitwigVocals",
      "#BitwigEditing",
      "#BitwigWorkflow",
    ],
    socialTemplate: {
      completionMessage:
        "Just wove the perfect vocal performance! 🧵🎤 Comping takes in Bitwig is a game-changer. The Bard is precise!",
      progressMessage:
        "Deep into take weaving today 🧵 Crafting the ideal vocal performance from multiple takes!",
    },
    resources: [],
    tags: ["vocals", "editing", "comping", "workflow"],
    estimatedRepeatability: "practice-recommended",
  },
  "pitch-perfection": {
    id: "pitch-perfection",
    name: "Pitch & Timing Perfection",
    subtitle: "Flawless Vocal Delivery",
    category: "character-path",
    characterId: "vocalist",
    icon: "🎶",
    difficulty: 4,
    estimatedDuration: 120,
    flavorText:
      "Every note in its place, every rhythm precise. Achieve vocal flawlessness with surgical precision.",
    description:
      "Master pitch correction, time alignment, and advanced vocal rhythm editing.",
    skillsAwarded: [
      { skillId: "vocal-processing", experiencePoints: 300 },
      { skillId: "audio-editing", experiencePoints: 150 },
    ],
    skillsRequired: [
      { skillId: "vocal-processing", minimumLevel: 1, required: true },
      { skillId: "audio-editing", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["vocal-capture-mastery", "take-weaving"],
    unlocksQuests: ["advanced-vocal-techniques", "live-vocal-performance"],
    stages: [
      {
        id: "pitch-correction-basics",
        title: "Introduction to Pitch Correction",
        duration: 35,
        order: 1,
        content: {
          type: "mixed",
          text: `# Refining Vocal Pitch

Pitch correction tools can subtly enhance or dramatically alter vocal performances.

## When to Use Pitch Correction
- Fixing minor intonation issues
- Creative autotune effects
- Blending harmonies
- Correcting off-key notes

## Bitwig's Pitch Shifter/Time Stretcher
- Non-destructive pitch manipulation
- Fine-tune individual notes or entire phrases
- Adjust formant for natural sound
- Integrate with other devices

## Ethical Considerations
- Use subtly for natural results
- Overuse can sound robotic and unnatural
- Preserve the human element of the performance`,
        },
        challenge: {
          id: "pitch-correction-challenge",
          title: "Correct Pitch on a Vocal Line",
          description:
            "Take a slightly off-key vocal recording and correct its pitch using Bitwig's tools.",
          hint: "Focus on subtle corrections to maintain a natural sound, adjusting formant if necessary.",
          type: "practice",
          completionPrompt:
            "Have you successfully corrected the pitch of the vocal line while maintaining a natural sound?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete pitch correction challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigBard",
      "#BitwigVocals",
      "#BitwigPitch",
      "#BitwigEditing",
    ],
    socialTemplate: {
      completionMessage:
        "Achieved pitch and timing perfection! 🎶🎤 Flawless vocal delivery unlocked. The Bard sings with precision!",
      progressMessage:
        "Working on pitch and timing today 🎶 Making every vocal note absolutely perfect!",
    },
    resources: [],
    tags: ["vocals", "pitch", "timing", "editing"],
    estimatedRepeatability: "practice-recommended",
  },

  // Character Path Quests: DJ
  "clip-launcher-mastery": {
    id: "clip-launcher-mastery",
    name: "Clip Launcher Mastery",
    subtitle: "Commanding the Grid",
    category: "character-path",
    characterId: "dj",
    icon: "🎮",
    difficulty: 3,
    estimatedDuration: 90,
    flavorText:
      "The grid of possibilities awaits your command. Master the flow of energy and rhythm.",
    description:
      "Navigate clip launcher interface, organize clips for performance, master quantized launching.",
    skillsAwarded: [
      { skillId: "live-performance", experiencePoints: 250 },
      { skillId: "workflow-optimization", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "workflow-optimization", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["basic-effect-chains"],
    unlocksQuests: ["beat-surgery", "realtime-fx-mastery"],
    stages: [
      {
        id: "interface-mastery",
        title: "Clip Launcher Interface",
        duration: 25,
        order: 1,
        content: {
          type: "mixed",
          text: `# The Clip Launcher Grid

Your command center for live performance and creative arrangement.

## Grid Organization
- **Scenes**: Horizontal rows of clips that play together
- **Tracks**: Vertical columns for different instruments/parts
- **Clips**: Individual audio or MIDI segments
- **Empty slots**: Available for recording or importing

## Launch Modes
- **Trigger**: Play once when launched
- **Toggle**: Start/stop with each press
- **Gate**: Play only while held
- **Repeat**: Loop continuously

## Color Coding System
- **Red**: Drums and percussion
- **Blue**: Bass and low-end elements
- **Green**: Melodic and harmonic content
- **Yellow**: Effects and transitions
- **Purple**: Vocals and leads`,
          media: [
            {
              type: "image",
              url: "/bitwig-clip-launcher-grid-interface-with-colored-c.png",
              alt: "Clip Launcher Grid",
              caption: "The clip launcher grid organized for live performance",
            },
          ],
        },
        challenge: {
          id: "grid-organization",
          title: "Organize Performance Grid",
          description:
            "Create a clip launcher session with organized scenes and color-coded tracks",
          hint: "Group similar elements in tracks and create scenes that work together musically",
          type: "practice",
          completionPrompt:
            "Is your clip launcher organized with logical scenes and color coding?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete grid organization challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigTrickster",
      "#BitwigClipLauncher",
      "#BitwigDJ",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Clip launcher mastery unlocked! 🎮🎚️ The grid responds to my command - energy flows where the Trickster directs!",
      progressMessage:
        "Commanding the clip launcher today 🎮 Learning to control energy and flow through the grid!",
    },
    resources: [
      {
        type: "external-link",
        title: "Clip Launcher Guide",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete clip launcher documentation",
      },
    ],
    tags: ["live", "performance", "clip-launcher", "dj"],
    estimatedRepeatability: "practice-recommended",
  },
  "beat-surgery": {
    id: "beat-surgery",
    name: "Beat Surgery",
    subtitle: "Deconstructing & Reconstructing Rhythm",
    category: "character-path",
    characterId: "dj",
    icon: "🔪",
    difficulty: 4,
    estimatedDuration: 120,
    flavorText:
      "Rhythm is the pulse of the crowd. Slice, dice, and reconstruct beats to create hypnotic grooves.",
    description:
      "Master beat slicing, drum re-sequencing, and advanced rhythmic manipulation.",
    skillsAwarded: [
      { skillId: "beat-making", experiencePoints: 300 },
      { skillId: "audio-editing", experiencePoints: 100 },
      { skillId: "live-performance", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "beat-making", minimumLevel: 1, required: true },
      { skillId: "audio-editing", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["clip-launcher-mastery"],
    unlocksQuests: ["realtime-fx-mastery", "dj-mixing"],
    stages: [
      {
        id: "slicing-techniques",
        title: "Advanced Beat Slicing",
        duration: 40,
        order: 1,
        content: {
          type: "mixed",
          text: `# Surgical Beat Dissection

Bitwig's slicing features allow for deep manipulation of drum loops and percussive material.

## The Slicer and Slicer MT
- **Slicer**: Automatically chops audio into rhythmic segments
- **Slicer MT**: Multi-track version for complex drum breaks
- Control slice points, playback modes, and envelopes

## Creative Applications
- **Rearrange beats**: Create entirely new patterns from existing loops
- **Randomization**: Introduce unexpected rhythmic variations
- **Effect per slice**: Apply unique processing to individual hits
- **Gate and stutter effects**: Rhythmic glitches and stops

## Warping and Transient Detection
- Precisely analyze and adjust transient markers
- Quantize sliced beats to the project grid
- Maintain rhythmic integrity during tempo changes`,
        },
        challenge: {
          id: "beat-slicing-challenge",
          title: "Reconstruct a Drum Loop",
          description:
            "Take a drum loop, slice it, and completely rearrange it into a new, compelling beat.",
          hint: "Experiment with different slice modes and sequencing individual slices in a MIDI clip.",
          type: "creation",
          completionPrompt:
            "Have you created a unique, compelling beat from a sliced drum loop?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete beat slicing challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigTrickster",
      "#BitwigBeatMaking",
      "#BitwigSlicing",
      "#BitwigDJ",
    ],
    socialTemplate: {
      completionMessage:
        "Beat Surgery complete! 🔪🥁 Sliced, diced, and reconstructed a drum loop into a new monster groove. The Trickster controls the rhythm!",
      progressMessage:
        "Performing Beat Surgery today 🔪 Deconstructing rhythms to build something new!",
    },
    resources: [],
    tags: ["beats", "slicing", "rhythm", "dj"],
    estimatedRepeatability: "practice-recommended",
  },
  "realtime-fx-mastery": {
    id: "realtime-fx-mastery",
    name: "Real-time FX Mastery",
    subtitle: "Improvising with Sound",
    category: "character-path",
    characterId: "dj",
    icon: "🎛️",
    difficulty: 4,
    estimatedDuration: 120,
    flavorText:
      "The dance floor is your canvas. Paint with spontaneous effects and transform the sound in the moment.",
    description:
      "Master performance-oriented effects, macro controls, and real-time sound manipulation.",
    skillsAwarded: [
      { skillId: "live-performance", experiencePoints: 300 },
      { skillId: "effect-processing", experiencePoints: 150 },
      { skillId: "workflow-optimization", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "live-performance", minimumLevel: 1, required: true },
      { skillId: "effect-processing", minimumLevel: 2, required: true },
    ],
    prerequisiteQuests: ["clip-launcher-mastery", "beat-surgery"],
    unlocksQuests: ["dj-mixing", "looper-mastery"],
    stages: [
      {
        id: "performance-effects",
        title: "Performance-Oriented Effects",
        duration: 35,
        order: 1,
        content: {
          type: "mixed",
          text: `# Effects for Live Manipulation

Certain effects are particularly powerful for real-time performance and improvisation.

## Creative Delays and Reverbs
- **Dub Delay**: Manual feedback and filtering for classic delay throws
- **Shimmer Reverb**: Pitched reverbs for ethereal pads and textures
- **Gated Reverb**: Rhythmic, impactful reverb tails

## Filters and EQ
- **Resonant Filters**: Dramatic sweeps and build-ups
- **Graphic EQ**: Sculpting overall frequency balance on the fly

## Glitch and Stutter Effects
- **Gater**: Rhythmic chopping of audio
- **Repeater**: Instant loops and stutters
- **Bit Crusher**: Lo-fi, crunchy textures

## Modulators for Live Control
- Use LFOs and envelopes to create rhythmic or evolving effects
- Map to macro controls for hands-on manipulation`,
        },
        challenge: {
          id: "live-fx-chain",
          title: "Build a Real-time FX Chain",
          description:
            "Create a device chain with multiple effects and map key parameters to macro controls for live manipulation.",
          hint: "Include a filter, delay, and reverb. Map cutoff, feedback, and wet/dry levels to macros.",
          type: "creation",
          completionPrompt:
            "Can you dynamically manipulate your FX chain using macro controls in real-time?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete live FX chain challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigTrickster",
      "#BitwigLive",
      "#BitwigEffects",
      "#BitwigDJ",
    ],
    socialTemplate: {
      completionMessage:
        "Real-time FX mastery unlocked! 🎛️✨ Transforming sound on the fly - the Trickster improvises with sonic magic!",
      progressMessage:
        "Diving into real-time effects today 🎛️ Learning to improvise and manipulate sound live!",
    },
    resources: [],
    tags: ["effects", "live", "performance", "dj"],
    estimatedRepeatability: "practice-recommended",
  },

  // Character Path Quests: Producer
  "piano-roll-foundations": {
    id: "piano-roll-foundations",
    name: "Piano Roll Foundations",
    subtitle: "Mastering the Musical Grid",
    category: "character-path",
    characterId: "producer",
    icon: "🎹",
    difficulty: 2,
    estimatedDuration: 90,
    flavorText:
      "Every Architect must master the grid of time and pitch. Here lies the foundation of all musical construction.",
    description:
      "Master MIDI editing, note entry, and musical timing in the Piano Roll.",
    skillsAwarded: [
      { skillId: "beat-making", experiencePoints: 200 },
      { skillId: "workflow-optimization", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "workflow-optimization", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["basic-effect-chains"],
    unlocksQuests: ["song-architecture", "sonic-balance"],
    stages: [
      {
        id: "understanding-grid",
        title: "Understanding the Piano Roll Grid",
        duration: 30,
        order: 1,
        content: {
          type: "mixed",
          text: `# The Piano Roll: Your Musical Canvas

The Piano Roll is where musical ideas become reality.

## Grid Fundamentals
- **Horizontal axis**: Time (beats, bars, measures)
- **Vertical axis**: Pitch (notes from C0 to C8)
- **Grid lines**: Beat divisions (1/4, 1/8, 1/16 notes)
- **Piano keyboard**: Visual pitch reference

## Navigation
- Zoom in/out with mouse wheel
- Scroll horizontally and vertically
- Snap to grid for precise timing
- Free placement for human feel

## Note Properties
- **Velocity**: How hard the note is played (volume)
- **Duration**: How long the note sustains
- **Timing**: Exact position in the timeline
- **Pitch**: Musical note value`,
          media: [
            {
              type: "image",
              url: "/piano-roll-interface-showing-grid--notes--and-pian.png",
              alt: "Piano Roll Grid",
              caption: "Understanding the Piano Roll interface",
            },
          ],
        },
        challenge: {
          id: "grid-navigation",
          title: "Navigate the Piano Roll",
          description:
            "Open a MIDI clip and create a simple melody using different note lengths",
          hint: "Use different grid divisions and note velocities to create musical expression",
          type: "practice",
          completionPrompt:
            "Have you created a melody with varied note lengths and velocities?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete grid navigation challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigArchitect",
      "#BitwigMIDI",
      "#BitwigPianoRoll",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Piano Roll mastery achieved! 🎹🎼 The Architect's foundation is solid - ready to build musical narratives!",
      progressMessage:
        "Mastering the Piano Roll today 🎹 Learning the musical grid that powers all MIDI creation!",
    },
    resources: [
      {
        type: "external-link",
        title: "Piano Roll Documentation",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete Piano Roll reference",
      },
    ],
    tags: ["midi", "piano-roll", "rhythm", "melody"],
    estimatedRepeatability: "practice-recommended",
  },
  "song-architecture": {
    id: "song-architecture",
    name: "Song Architecture",
    subtitle: "Building Musical Narratives",
    category: "character-path",
    characterId: "producer",
    icon: "🏗️",
    difficulty: 3,
    estimatedDuration: 150,
    flavorText:
      "Every great song tells a story. Learn to architect journeys that captivate and move the soul.",
    description:
      "Master song structure, arrangement techniques, and musical storytelling.",
    skillsAwarded: [
      { skillId: "song-arrangement", experiencePoints: 300 },
      { skillId: "workflow-optimization", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "beat-making", minimumLevel: 1, required: true },
      { skillId: "workflow-optimization", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["piano-roll-foundations"],
    unlocksQuests: ["sonic-balance", "final-polish"],
    stages: [
      {
        id: "song-form-analysis",
        title: "Understanding Song Structure",
        duration: 40,
        order: 1,
        content: {
          type: "mixed",
          text: `# The Architecture of Songs

Every memorable song follows structural principles that guide the listener's journey.

## Classic Song Forms
- **ABABCB**: Verse-Chorus-Verse-Chorus-Bridge-Chorus
- **AABA**: 32-bar form (verse-verse-bridge-verse)
- **12-bar blues**: AAB lyrical pattern
- **Through-composed**: Continuously evolving structure

## Energy Curve Design
- **Introduction**: Set mood and expectations
- **Build-up**: Increase tension and anticipation
- **Climax**: Emotional and dynamic peak
- **Resolution**: Satisfying conclusion

## Section Functions
- **Verse**: Tells the story, builds narrative
- **Chorus**: Emotional center, most memorable
- **Bridge**: Contrast, new perspective
- **Pre-chorus**: Builds anticipation
- **Outro**: Provides closure`,
          media: [
            {
              type: "image",
              url: "/song-structure-diagram-showing-verse-chorus-bridge.png",
              alt: "Song Structure",
              caption: "Classic song structure and energy curve",
            },
          ],
        },
        challenge: {
          id: "structure-analysis",
          title: "Analyze Song Structures",
          description:
            "Identify the structure of three different songs in different genres",
          hint: "Listen for repeated sections, energy changes, and how the story unfolds",
          type: "analysis",
          completionPrompt:
            "Can you identify verse, chorus, bridge, and other sections in different songs?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete structure analysis challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigArchitect",
      "#BitwigArrangement",
      "#BitwigSongStructure",
      "#BitwigLinux",
    ],
    socialTemplate: {
      completionMessage:
        "Song architecture mastered! 🏗️🎼 Building musical narratives with perfect structure - the Architect's vision takes shape!",
      progressMessage:
        "Learning song architecture today 🏗️ Understanding how to build compelling musical narratives!",
    },
    resources: [
      {
        type: "external-link",
        title: "Song Structure Guide",
        url: "https://www.bitwig.com/support/documentation/",
        description: "Complete arrangement and structure documentation",
      },
    ],
    tags: ["arrangement", "structure", "composition", "producer"],
    estimatedRepeatability: "practice-recommended",
  },
  "sonic-balance": {
    id: "sonic-balance",
    name: "Sonic Balance",
    subtitle: "The Art of Mixing",
    category: "character-path",
    characterId: "producer",
    icon: "⚖️",
    difficulty: 3,
    estimatedDuration: 150,
    flavorText:
      "Bring order to chaos, clarity to cacophony. Balance every element to create a harmonious whole.",
    description:
      "Master the fundamentals of mixing, including volume, panning, EQ, and dynamics.",
    skillsAwarded: [
      { skillId: "mixing-techniques", experiencePoints: 300 },
      { skillId: "effect-processing", experiencePoints: 100 },
      { skillId: "audio-routing", experiencePoints: 50 },
    ],
    skillsRequired: [
      { skillId: "song-arrangement", minimumLevel: 1, required: true },
      { skillId: "effect-processing", minimumLevel: 1, required: true },
      { skillId: "audio-routing", minimumLevel: 1, required: true },
    ],
    prerequisiteQuests: ["song-architecture", "basic-effect-chains"],
    unlocksQuests: ["final-polish", "advanced-mixing-techniques"],
    stages: [
      {
        id: "volume-panning",
        title: "Volume & Panning Fundamentals",
        duration: 30,
        order: 1,
        content: {
          type: "mixed",
          text: `# Creating Space in Your Mix

Volume and panning are the most fundamental tools for creating a sense of space and separation.

## Volume (Level)
- **Gain Staging**: Optimizing levels throughout the signal chain
- **Relative Mixing**: Balancing elements against each other
- **Fader Automation**: Creating dynamic movement over time

## Panning (Stereo Field)
- **Mono Compatibility**: Ensuring mix translates to mono systems
- **Stereo Imaging**: Widening or narrowing sounds
- **Creative Panning**: Automating position for effects
- **Center Elements**: Kick, Snare, Bass, Lead Vocals often centered`,
        },
        challenge: {
          id: "mix-balance",
          title: "Achieve Basic Mix Balance",
          description:
            "Take a multi-track project and balance volumes and panning for clarity and separation.",
          hint: "Start with essential elements (drums, bass, vocals), then add melodic parts. Check in mono.",
          type: "practice",
          completionPrompt:
            "Have you achieved a clear and balanced mix using only volume and panning?",
        },
        completionCriteria: {
          type: "challenge-based",
          requiredActions: ["Complete mix balance challenge"],
        },
      },
    ],
    hashtags: [
      "#BitwigArchitect",
      "#BitwigMixing",
      "#BitwigBalance",
      "#BitwigProducer",
    ],
    socialTemplate: {
      completionMessage:
        "Achieved sonic balance! ⚖️🎼 Mastering volume, panning, EQ - my mixes are clearer than ever. The Architect builds harmony!",
      progressMessage:
        "Diving into sonic balance today ⚖️ Learning the art of mixing and creating clarity!",
    },
    resources: [],
    tags: ["mixing", "eq", "compression", "balance"],
    estimatedRepeatability: "practice-recommended",
  },
};

// ============================================================================
// CHARACTER DEFINITIONS (with new skill-based unlock requirements)
// ============================================================================

export const characters: Record<CharacterId, Character> = {
  "sound-designer": {
    id: "sound-designer",
    name: "Sound Designer",
    title: "The Alchemist",
    emoji: "🧙",
    color: "#8b5cf6",
    description: "The architect of sound, shaping textures and sonic worlds.",
    philosophy:
      "Sound is matter to be sculpted, frequencies to be woven into new realities.",
    signatureAbility: "Summon Oscillator",
    unlockRequirement: {
      foundationProgress: 60, // Still useful as overall metric
      prerequisiteQuests: ["basic-effect-chains"],
      skillRequirements: [
        { skillId: "linux-audio-basics", minimumLevel: 2, required: true },
        { skillId: "interface-navigation", minimumLevel: 2, required: true },
        { skillId: "audio-routing", minimumLevel: 1, required: true },
      ],
    },
  },
  vocalist: {
    id: "vocalist",
    name: "Vocalist",
    title: "The Bard",
    emoji: "🎤",
    color: "#f59e0b",
    description: "The expressive voice at the center of the music.",
    philosophy: "Every breath carries emotion, every phrase tells a story.",
    signatureAbility: "Voice of Resonance",
    unlockRequirement: {
      foundationProgress: 60,
      prerequisiteQuests: ["basic-effect-chains"],
      skillRequirements: [
        { skillId: "linux-audio-basics", minimumLevel: 2, required: true },
        { skillId: "interface-navigation", minimumLevel: 2, required: true },
        { skillId: "recording-techniques", minimumLevel: 1, required: true },
      ],
    },
  },
  dj: {
    id: "dj",
    name: "DJ",
    title: "The Trickster",
    emoji: "🎚️",
    color: "#10b981",
    description: "The energy shaper, controlling the room's momentum.",
    philosophy: "Music flows like energy - guide it, shape it, unleash it.",
    signatureAbility: "Loop Shapeshift",
    unlockRequirement: {
      foundationProgress: 60,
      prerequisiteQuests: ["basic-effect-chains"],
      skillRequirements: [
        { skillId: "linux-audio-basics", minimumLevel: 2, required: true },
        { skillId: "interface-navigation", minimumLevel: 2, required: true },
        { skillId: "workflow-optimization", minimumLevel: 1, required: true },
      ],
    },
  },
  producer: {
    id: "producer",
    name: "Producer",
    title: "The Architect",
    emoji: "🎼",
    color: "#3b82f6",
    description:
      "The storyteller who pulls everything together into finished works.",
    philosophy:
      "Every element serves the whole, every decision shapes the journey.",
    signatureAbility: "Arrange the Saga",
    unlockRequirement: {
      foundationProgress: 60,
      prerequisiteQuests: ["basic-effect-chains"],
      skillRequirements: [
        { skillId: "linux-audio-basics", minimumLevel: 2, required: true },
        { skillId: "interface-navigation", minimumLevel: 2, required: true },
        { skillId: "audio-routing", minimumLevel: 1, required: true },
      ],
    },
  },
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export const getAllQuests = (): Quest[] => {
  return Object.values(quests);
};

export const getQuestById = (id: QuestId): Quest | undefined => {
  return quests[id];
};

export const getCharacterQuests = (characterId: CharacterId): Quest[] => {
  return Object.values(quests).filter(
    (quest) => quest.characterId === characterId,
  );
};

export const getSkillById = (id: SkillId): Skill | undefined => {
  return skills[id];
};

export const getSkillsForCharacter = (characterId: CharacterId): Skill[] => {
  return Object.values(skills).filter((skill) =>
    skill.relevantCharacters.includes(characterId),
  );
};

// You can add more utility functions here as needed,
// e.g., to filter quests by skill requirements, etc.
export const getQuestsAwardingSkill = (skillId: SkillId): Quest[] => {
  return Object.values(quests).filter((quest) =>
    quest.skillsAwarded.some((award) => award.skillId === skillId),
  );
};

export const getQuestsRequiringSkill = (
  skillId: SkillId,
  minLevel?: number,
): Quest[] => {
  return Object.values(quests).filter((quest) =>
    quest.skillsRequired?.some(
      (req) =>
        req.skillId === skillId &&
        (!minLevel || req.minimumLevel <= (minLevel || 0)),
    ),
  );
};

// Helper functions for filtering quests by category
export const getFoundationQuests = (): Quest[] => {
  return Object.values(quests).filter(
    (quest) => quest.category === "foundation",
  );
};

export const getCharacterPathQuests = (): Quest[] => {
  return Object.values(quests).filter(
    (quest) => quest.category === "character-path",
  );
};

export const getAdvancedQuests = (): Quest[] => {
  return Object.values(quests).filter((quest) => quest.category === "advanced");
};

export const getCommunityQuests = (): Quest[] => {
  return Object.values(quests).filter(
    (quest) => quest.category === "community",
  );
};

export const getQuestsByCategory = (category: QuestCategory): Quest[] => {
  return Object.values(quests).filter((quest) => quest.category === category);
};

// Legacy export removed to prevent initialization issues

export const canStartQuest = (
  quest: Quest,
  userSkillProgress: Record<SkillId, { currentLevel: number }>,
  userQuestProgress: Record<QuestId, { status: string }>,
): boolean => {
  // Check quest prerequisites
  const allPrereqQuestsCompleted = quest.prerequisiteQuests.every(
    (prereqId) => userQuestProgress[prereqId]?.status === "completed",
  );
  if (!allPrereqQuestsCompleted) return false;

  // Check skill prerequisites
  const allPrereqSkillsMet = quest.skillsRequired.every(
    (req: SkillPrerequisite) => {
      const userSkill = userSkillProgress[req.skillId];
      return userSkill && userSkill.currentLevel >= req.minimumLevel;
    },
  );

  return allPrereqSkillsMet;
};

export const canUnlockCharacter = (
  character: Character,
  foundationProgress: number,
  userSkillProgress: Record<SkillId, { currentLevel: number }>,
  userQuestProgress: Record<QuestId, { status: string }>,
): boolean => {
  const { unlockRequirement } = character;

  // Check foundation progress
  if (foundationProgress < unlockRequirement.foundationProgress) return false;

  // Check prerequisite quests
  const allPrereqQuestsCompleted =
    unlockRequirement.prerequisiteQuests?.every(
      (questId) => userQuestProgress[questId]?.status === "completed",
    ) ?? true;
  if (!allPrereqQuestsCompleted) return false;

  // Check skill requirements
  const allSkillRequirementsMet =
    unlockRequirement.skillRequirements?.every((req: SkillPrerequisite) => {
      const userSkill = userSkillProgress[req.skillId];
      return userSkill && userSkill.currentLevel >= req.minimumLevel;
    }) ?? true;

  return allSkillRequirementsMet;
};
