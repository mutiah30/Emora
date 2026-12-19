import React, { useState, useEffect, useRef, useMemo } from 'react';
import AuthScreen from './AuthScreen.jsx';
import {
  Activity,
  BatteryCharging,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  History,
  Info,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Play,
  Sparkles,
  Square,
  User,
  Video,
  Wifi,
  WifiOff,
  BookOpen,
  X,
  Calendar,
  BarChart3
} from 'lucide-react';

// ============================================================================
// PREDEFINED RESEARCH & FEEDBACK CONFIGURATION (NON-DIAGNOSTIC)
// ============================================================================

const VA_CATEGORIES = {
  'POSITIVE-HIGH': {
    id: 'POSITIVE-HIGH',
    label: 'Positive-High',
    valenceLabel: 'Positive Valence',
    arousalLabel: 'High Arousal',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotColor: 'bg-emerald-500',
    accentHex: '#10b981',
    cardBorder: 'border-emerald-200',
    quadrantTitle: 'Top-Right Quadrant',
    experiences: ['Joy', 'Excitement', 'Enthusiasm', 'Alertness'],
    understanding:
      'You may be experiencing an energized and pleasant emotional state. This pattern is typically associated with high engagement, alertness, and positive mood.',
    whatCanYouDo: [
      'Channel this positive momentum into a creative task or meaningful goal.',
      'Take a brief moment to appreciate what contributed to this uplifting feeling.',
      'Share encouragement or gratitude with someone around you.'
    ],
    activitySectionTitle: 'Share Your Positivity',
    activitySuggestions: [
      {
        title: 'Gratitude Voice Note or Message',
        duration: '3 mins',
        description: 'Send a quick thank-you message to a friend, classmate, or family member.'
      },
      {
        title: 'Creative Brainstorming Sprint',
        duration: '10 mins',
        description: 'Jot down fresh ideas for a personal project while your mental energy is high.'
      },
      {
        title: 'Three Good Things Reflection',
        duration: '5 mins',
        description: 'Write down three moments from today that brought you energy or satisfaction.'
      },
      {
        title: 'Uplifting Playlist Break',
        duration: '5 mins',
        description: 'Listen to a favorite upbeat track to sustain your positive focus.'
      }
    ]
  },
  'POSITIVE-LOW': {
    id: 'POSITIVE-LOW',
    label: 'Positive-Low',
    valenceLabel: 'Positive Valence',
    arousalLabel: 'Low Arousal',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    dotColor: 'bg-sky-500',
    accentHex: '#0ea5e9',
    cardBorder: 'border-sky-200',
    quadrantTitle: 'Bottom-Right Quadrant',
    experiences: ['Calmness', 'Contentment', 'Relaxation', 'Serenity'],
    understanding:
      'You may be experiencing a calm, grounded, and pleasant state. This may be associated with low mental tension and steady emotional comfort.',
    whatCanYouDo: [
      'Protect this quiet headspace by minimizing unnecessary digital distractions.',
      'Enjoy a slow-paced activity such as light reading or sipping warm tea.',
      'Notice the steady rhythm of your breathing to anchor this sense of ease.'
    ],
    activitySectionTitle: 'Maintain Your Inner Peace',
    activitySuggestions: [
      {
        title: 'Quiet Tea or Water Pause',
        duration: '5 mins',
        description: 'Step away from screens and enjoy a warm beverage without multitasking.'
      },
      {
        title: 'Peaceful Reading Session',
        duration: '15 mins',
        description: 'Read a chapter of a light, non-work book in a comfortable chair.'
      },
      {
        title: 'Mindful Sensory Check-In',
        duration: '4 mins',
        description: 'Notice five calming details in your immediate surroundings.'
      },
      {
        title: 'Soft Instrumental Ambient Break',
        duration: '8 mins',
        description: 'Rest your eyes while listening to gentle acoustic or nature audio.'
      }
    ]
  },
  'NEGATIVE-HIGH': {
    id: 'NEGATIVE-HIGH',
    label: 'Negative-High',
    valenceLabel: 'Negative Valence',
    arousalLabel: 'High Arousal',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
    dotColor: 'bg-rose-500',
    accentHex: '#f43f5e',
    cardBorder: 'border-rose-200',
    quadrantTitle: 'Top-Left Quadrant',
    experiences: ['Stress', 'Anxiety', 'Frustration', 'Tension'],
    understanding:
      'You may be experiencing heightened mental activation paired with discomfort or tension. This may be associated with feeling overwhelmed, hurried, or under pressure.',
    whatCanYouDo: [
      'Pause demanding tasks for a few minutes to let your nervous system settle.',
      'Slow down your breathing with longer exhales than inhales.',
      'Step away from bright screens or noisy environments briefly.'
    ],
    activitySectionTitle: 'Regain Your Calmness',
    activitySuggestions: [
      {
        title: '4-7-8 Paced Breathing',
        duration: '3 mins',
        description: 'Inhale gently for 4 seconds, hold for 7 seconds, and exhale slowly for 8 seconds.'
      },
      {
        title: '5-4-3-2-1 Grounding Exercise',
        duration: '4 mins',
        description: 'Identify 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.'
      },
      {
        title: 'Shoulder & Jaw Release',
        duration: '3 mins',
        description: 'Unclench your jaw, drop your shoulders away from your ears, and stretch gently.'
      },
      {
        title: 'Cool Water Reset',
        duration: '2 mins',
        description: 'Wash your face or hands with cool water to interrupt acute tension.'
      }
    ]
  },
  'NEGATIVE-LOW': {
    id: 'NEGATIVE-LOW',
    label: 'Negative-Low',
    valenceLabel: 'Negative Valence',
    arousalLabel: 'Low Arousal',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dotColor: 'bg-indigo-500',
    accentHex: '#6366f1',
    cardBorder: 'border-indigo-200',
    quadrantTitle: 'Bottom-Left Quadrant',
    experiences: ['Fatigue', 'Sadness', 'Boredom', 'Low Energy'],
    understanding:
      'You may be experiencing low energy paired with a subdued or heavy mood. This may be associated with mental fatigue, tiredness, or a need for gentle restoration.',
    whatCanYouDo: [
      'Be gentle with yourself and avoid forcing high-intensity productivity right now.',
      'Introduce a small, low-effort change of scenery or fresh air.',
      'Engage in a comforting, low-pressure activity you normally enjoy.'
    ],
    activitySectionTitle: 'Reconnect with Yourself and Others',
    activitySuggestions: [
      {
        title: 'Gentle Outdoor Walk',
        duration: '10 mins',
        description: 'Take a slow walk outside to get natural daylight and fresh air.'
      },
      {
        title: 'Low-Pressure Hobby Time',
        duration: '15 mins',
        description: 'Spend a few minutes sketching, listening to music, or tending to a plant.'
      },
      {
        title: 'Light Full-Body Stretch',
        duration: '5 mins',
        description: 'Stand up and do easy overhead and side stretches to awaken circulation.'
      },
      {
        title: 'Casual Check-In with a Friend',
        duration: '5 mins',
        description: 'Send a simple hello to someone you feel comfortable talking with.'
      }
    ]
  }
};

// ============================================================================
// WELLBEING RESOURCE LIBRARY DATA
// ============================================================================

const WELLBEING_RESOURCES = [
  // Positive-High
  {
    id: 'res-ph-1',
    category: 'POSITIVE-HIGH',
    subType: 'Creative activities',
    title: '10-Minute Expressive Mind-Mapping',
    description: 'A structured visual brainstorming method to capture ideas and creative momentum.',
    duration: '10 mins',
    actionType: 'activity',
    accentGradient: 'from-emerald-400 to-teal-500',
    instructions: [
      'Take a blank sheet of paper and write a central theme or personal goal in the middle.',
      'Set a 10-minute timer and branch out freely with keywords, sketches, or connections without editing.',
      'Circle the top two branches that feel most exciting to explore later this week.'
    ]
  },
  {
    id: 'res-ph-2',
    category: 'POSITIVE-HIGH',
    subType: 'Gratitude exercises',
    title: 'Three Good Things Journal Template',
    description: 'A simple structured exercise for recording positive daily events and their causes.',
    duration: '5 mins',
    actionType: 'activity',
    accentGradient: 'from-emerald-500 to-green-600',
    instructions: [
      'List three specific events from the past 24 hours that went well, no matter how small.',
      'Next to each item, write one sentence explaining what made that event possible.',
      'Keep the note somewhere visible as a reference point.'
    ]
  },
  {
    id: 'res-ph-3',
    category: 'POSITIVE-HIGH',
    subType: 'Uplifting and inspirational content',
    title: 'Uplifting Acoustic & Ambient Focus Mix',
    description: 'Curated instrumental background audio designed for bright, energized study or creative sessions.',
    duration: '15 mins',
    actionType: 'video',
    externalUrl: 'https://www.youtube.com/results?search_query=uplifting+acoustic+instrumental+music',
    accentGradient: 'from-teal-400 to-emerald-600',
    instructions: [
      'Put on headphones at a comfortable volume.',
      'Use this uplifting instrumental track during creative writing, coding, or planning.'
    ]
  },

  // Positive-Low
  {
    id: 'res-pl-1',
    category: 'POSITIVE-LOW',
    subType: 'Guided mindfulness',
    title: 'Body Scan Awareness Practice',
    description: 'A step-by-step attention exercise moving gently from head to toe.',
    duration: '8 mins',
    actionType: 'activity',
    accentGradient: 'from-sky-400 to-blue-500',
    instructions: [
      'Sit upright or lie back in a quiet space with your eyes closed or lowered.',
      'Bring gentle attention to your forehead, jaw, and shoulders for three slow breaths.',
      'Gradually move your awareness down through your arms, torso, legs, and feet.'
    ]
  },
  {
    id: 'res-pl-2',
    category: 'POSITIVE-LOW',
    subType: 'Relaxation activities',
    title: 'Screen-Free Tea & Stillness Ritual',
    description: 'An unhurried sensory break centered on warmth, aroma, and quiet pause.',
    duration: '10 mins',
    actionType: 'activity',
    accentGradient: 'from-cyan-400 to-sky-600',
    instructions: [
      'Prepare a cup of herbal tea or warm water and step away from all screens.',
      'Hold the warm cup with both hands and notice the steam and aroma before sipping.',
      'Remain seated quietly until you finish the cup.'
    ]
  },
  {
    id: 'res-pl-3',
    category: 'POSITIVE-LOW',
    subType: 'Peaceful nature videos',
    title: '4K Forest Stream & Birds Ambient Video',
    description: 'Calming natural woodland scenery with gentle running water audio.',
    duration: '20 mins',
    actionType: 'video',
    externalUrl: 'https://www.youtube.com/results?search_query=peaceful+forest+stream+nature+sounds+4k',
    accentGradient: 'from-sky-500 to-indigo-500',
    instructions: [
      'Open the nature video in full screen or keep it playing softly in the background.',
      'Allow your eyes to rest on the natural movement of water and leaves.'
    ]
  },

  // Negative-High
  {
    id: 'res-nh-1',
    category: 'NEGATIVE-HIGH',
    subType: 'Progressive muscle relaxation',
    title: 'Seated Tension & Release Sequence',
    description: 'Targeted muscle contraction and release for neck, shoulders, and hands.',
    duration: '7 mins',
    actionType: 'activity',
    accentGradient: 'from-pink-500 to-rose-600',
    instructions: [
      'Sit with both feet flat on the floor and hands resting on your thighs.',
      'Tighten the muscles in your hands and forearms for 5 seconds, then let go completely for 10 seconds.',
      'Repeat the same 5-second tension and 10-second release with your shoulders and forehead.'
    ]
  },
  {
    id: 'res-nh-2',
    category: 'NEGATIVE-HIGH',
    subType: 'Grounding techniques',
    title: '5-4-3-2-1 Sensory Anchoring',
    description: 'A practical orientation method using your five physical senses to anchor attention.',
    duration: '5 mins',
    actionType: 'activity',
    accentGradient: 'from-rose-500 to-orange-500',
    instructions: [
      'Look around the room and silently name 5 distinct objects you can see.',
      'Notice 4 physical textures you can feel (e.g., chair fabric, feet on floor).',
      'Listen for 3 distant or nearby sounds, identify 2 scents, and take 1 slow breath.'
    ]
  },
  {
    id: 'res-nh-3',
    category: 'NEGATIVE-HIGH',
    subType: 'Guided breathing exercises',
    title: '4-7-8 Paced Breathing Guide',
    description: 'A rhythmic breathing pattern featuring an extended exhale to slow rapid pacing.',
    duration: '4 mins',
    actionType: 'video',
    externalUrl: 'https://www.youtube.com/results?search_query=4+7+8+guided+breathing+exercise',
    accentGradient: 'from-rose-400 to-pink-600',
    instructions: [
      'Empty your lungs completely with a soft sigh.',
      'Inhale quietly through your nose for 4 seconds.',
      'Hold the breath for 7 seconds, then exhale steadily through your mouth for 8 seconds. Repeat 4 cycles.'
    ]
  },

  // Negative-Low
  {
    id: 'res-nl-1',
    category: 'NEGATIVE-LOW',
    subType: 'Simple creative activities',
    title: 'Continuous-Line Contour Sketching',
    description: 'A low-pressure drawing exercise where your pen stays on the page.',
    duration: '8 mins',
    actionType: 'activity',
    accentGradient: 'from-indigo-500 to-blue-600',
    instructions: [
      'Pick a simple everyday object nearby such as a mug, leaf, or headphone.',
      'Place your pen on paper and draw its outline without lifting the pen or looking down often.',
      'Focus purely on observing shapes rather than creating a finished artwork.'
    ]
  },
  {
    id: 'res-nl-3',
    category: 'NEGATIVE-LOW',
    subType: 'Gratitude journaling',
    title: '3-Minute Gratitude Journaling',
    description: 'A short reflection activity that encourages users to recognise small positive moments in their daily lives.',
    duration: '3 mins',
    actionType: 'activity',
    accentGradient: 'from-blue-400 to-indigo-500',
    instructions: [
      'Find a comfortable position and take a moment to relax.',
      'Think of three small things that made you feel grateful today.',
      'Write them down in a notebook or reflect on why these moments matter to you.',
      'End by identifying one small thing you look forward to tomorrow.'
    ]
  },
  {
    id: 'res-nl-2',
    category: 'NEGATIVE-LOW',
    subType: 'Positive affirmations',
    title: '5-Minute Nature Relaxation',
    description: 'A calming video combining peaceful nature visuals, gentle background music and positive affirmations to help improve mood.',
    duration: '5 mins',
    actionType: 'video',
    externalUrl: 'https://www.youtube.com/results?search_query=5+minute+positive+affirmations+calming+nature+video',
    accentGradient: 'from-sky-400 to-blue-600',
    instructions: [
      'Find a comfortable and quiet place.',
      'Play the video and focus on the peaceful nature visuals.',
      'Listen to the positive affirmations and take slow, natural breaths.',
      'Allow yourself to relax without pressuring yourself to feel happy immediately.'
    ]
  },
];

// ============================================================================
// INITIAL SAMPLE SESSIONS
// ============================================================================

const INITIAL_SESSIONS = [
  {
    id: 'EM-1042',
    dayOfWeek: 'Sun',
    date: 'Dec 10, 2026 · 10:15 AM',
    durationSeconds: 185,
    category: 'NEGATIVE-HIGH',
    valenceScore: 2.8,
    arousalScore: 8.2,
    confidence: 84,
    suggestionIndex: 0
  },
  {
    id: 'EM-1041',
    dayOfWeek: 'Sat',
    date: 'Dec 09, 2026 · 04:40 PM',
    durationSeconds: 240,
    category: 'POSITIVE-LOW',
    valenceScore: 7.4,
    arousalScore: 3.1,
    confidence: 88,
    suggestionIndex: 1
  },
  {
    id: 'EM-1040',
    dayOfWeek: 'Fri',
    date: 'Dec 08, 2026 · 02:10 PM',
    durationSeconds: 210,
    category: 'POSITIVE-HIGH',
    valenceScore: 8.1,
    arousalScore: 7.6,
    confidence: 81,
    suggestionIndex: 0
  },
  {
    id: 'EM-1039',
    dayOfWeek: 'Wed',
    date: 'Dec 06, 2026 · 08:50 PM',
    durationSeconds: 195,
    category: 'NEGATIVE-LOW',
    valenceScore: 3.2,
    arousalScore: 2.9,
    confidence: 79,
    suggestionIndex: 0
  },
  {
    id: 'EM-1038',
    dayOfWeek: 'Tue',
    date: 'Dec 05, 2026 · 11:20 AM',
    durationSeconds: 300,
    category: 'POSITIVE-LOW',
    valenceScore: 6.5,
    arousalScore: 3.4,
    confidence: 86,
    suggestionIndex: 2
  },
  {
    id: 'EM-1037',
    dayOfWeek: 'Mon',
    date: 'Dec 04, 2026 · 03:30 PM',
    durationSeconds: 225,
    category: 'POSITIVE-HIGH',
    valenceScore: 7.2,
    arousalScore: 7.1,
    confidence: 83,
    suggestionIndex: 1
  },
  {
    id: 'EM-1036',
    dayOfWeek: 'Mon',
    date: 'Dec 04, 2026 · 09:45 AM',
    durationSeconds: 180,
    category: 'POSITIVE-HIGH',
    valenceScore: 6.8,
    arousalScore: 6.9,
    confidence: 80,
    suggestionIndex: 0
  }
];

const WEEK_DAYS_CONFIG = [
  { key: 'Mon', label: 'Monday', dateLabel: 'Mon, Dec 04', color: '#4f46e5' },
  { key: 'Tue', label: 'Tuesday', dateLabel: 'Tue, Dec 05', color: '#0ea5e9' },
  { key: 'Wed', label: 'Wednesday', dateLabel: 'Wed, Dec 06', color: '#8b5cf6' },
  { key: 'Thu', label: 'Thursday', dateLabel: 'Thu, Dec 07', color: '#64748b' },
  { key: 'Fri', label: 'Friday', dateLabel: 'Fri, Dec 08', color: '#10b981' },
  { key: 'Sat', label: 'Saturday', dateLabel: 'Sat, Dec 09', color: '#f59e0b' },
  { key: 'Sun', label: 'Sunday', dateLabel: 'Sun, Dec 10', color: '#f43f5e' }
];

function getCategoryFromScores(valence, arousal) {
  const isPositive = valence >= 5.5;
  const isHigh = arousal >= 5.5;
  if (isPositive && isHigh) return 'POSITIVE-HIGH';
  if (isPositive && !isHigh) return 'POSITIVE-LOW';
  if (!isPositive && isHigh) return 'NEGATIVE-HIGH';
  return 'NEGATIVE-LOW';
}

function formatDuration(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Authentication State (Log In / Sign Up)
  const [currentUser, setCurrentUser] = useState(null); // null => shows AuthScreen

  // Navigation State: 'dashboard' | 'monitoring' | 'result' | 'resources' | 'history'
  const [activePage, setActivePage] = useState('dashboard');

  // Muse 2 Hardware Simulation State
  const [deviceConnected, setDeviceConnected] = useState(true);
  const [batteryLevel, setBatteryLevel] = useState(86);

  // Session Records & Selected Analysis Result
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState(INITIAL_SESSIONS[0].id);

  // Live Monitoring State
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [monitoringNotice, setMonitoringNotice] = useState('');

  // Result Page Secondary Detail Toggles
  const [showVaDetail, setShowVaDetail] = useState(true);
  const [showConfidenceDetail, setShowConfidenceDetail] = useState(true);

  // Wellbeing Resource Library State
  const [resourceCategory, setResourceCategory] = useState('POSITIVE-HIGH');
  const [selectedResourceModal, setSelectedResourceModal] = useState(null);

  // Session History Weekly VA Mood Tracker Selected/Hovered Day
  const [activeDayKey, setActiveDayKey] = useState('Sun');

  const currentSession = useMemo(
    () => sessions.find((s) => s.id === selectedSessionId) || sessions[0],
    [sessions, selectedSessionId]
  );

  // Live EEG Monitoring timer
  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  // Start Live Session
  const handleStartSession = () => {
    if (!deviceConnected) {
      setMonitoringNotice('Please connect your Muse 2 headband before starting a session.');
      return;
    }
    setMonitoringNotice('');
    setElapsedSeconds(0);
    setIsRecording(true);
  };

  // Stop Live Session & Trigger ML Classification Simulation
  const handleStopSession = () => {
    if (!isRecording) return;
    setIsRecording(false);
    setIsAnalyzing(true);

    const recordedDuration = Math.max(elapsedSeconds, 12);

    setTimeout(() => {
      const categoryKeys = Object.keys(VA_CATEGORIES);
      const chosenCat = categoryKeys[Math.floor(Math.random() * categoryKeys.length)];

      // Generate realistic 1-10 Valence & Arousal scores matching chosenCat
      const valenceScore =
        chosenCat.startsWith('POSITIVE')
          ? Number((6.2 + Math.random() * 3.0).toFixed(1))
          : Number((1.8 + Math.random() * 3.0).toFixed(1));

      const arousalScore =
        chosenCat.endsWith('HIGH')
          ? Number((6.4 + Math.random() * 2.8).toFixed(1))
          : Number((1.9 + Math.random() * 2.9).toFixed(1));

      const newSession = {
        id: `EM-${1043 + sessions.length}`,
        dayOfWeek: 'Sun',
        date: 'Dec 15, 2026 · Just now',
        durationSeconds: recordedDuration,
        category: chosenCat,
        valenceScore,
        arousalScore,
        confidence: Math.floor(78 + Math.random() * 14),
        suggestionIndex: Math.floor(Math.random() * 4)
      };

      setSessions((prev) => [newSession, ...prev]);
      setSelectedSessionId(newSession.id);
      setActiveDayKey('Sun');
      setIsAnalyzing(false);
      setActivePage('result');
    }, 1300);
  };

  // Show Log In / Sign Up Screen when not logged in
  if (!currentUser) {
    return (
      <AuthScreen
        onAuthenticated={(userObj) => {
          setCurrentUser(userObj);
          setActivePage('dashboard');
        }}
      />
    );
  }

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Live Monitoring', icon: Activity },
    { id: 'result', label: 'Analysis Result', icon: Sparkles },
    { id: 'resources', label: 'Wellbeing Resources', icon: BookOpen },
    { id: 'history', label: 'Session History', icon: History }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col md:flex-row font-sans antialiased">
      {/* ====================================================================
          CONSISTENT SIDEBAR NAVIGATION
         ==================================================================== */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200/80 flex flex-col justify-between shrink-0">
        <div>
          {/* Emora Brand Header */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-400 flex items-center justify-center text-white shadow-sm">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-slate-900 block leading-none">
                  Emora
                </span>
                <span className="text-[11px] font-medium text-slate-400 tracking-wide">
                  EEG Emotion System
                </span>
              </div>
            </div>
          </div>

          {/* Primary Menu */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (!isRecording && !isAnalyzing) {
                      setActivePage(item.id);
                    }
                  }}
                  disabled={isRecording || isAnalyzing}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 shadow-lg shadow-indigo-900/5'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  } ${isRecording || isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-indigo-600' : 'text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                  {item.id === 'monitoring' && isRecording && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Muse 2 Status & User Account Card */}
        <div className="p-4 border-t border-slate-100 space-y-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 hidden md:block">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-slate-700">Muse 2 Headband</span>
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
                  deviceConnected
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    deviceConnected ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                />
                {deviceConnected ? 'Connected' : 'Offline'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>4 Channels (TP9–TP10)</span>
              <span>{deviceConnected ? `${batteryLevel}%` : '--'}</span>
            </div>
          </div>

          {/* Logged-In User & Log Out Button */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0 uppercase">
                {currentUser.username.slice(0, 2)}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {currentUser.username}
                </p>
                <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
              </div>
            </div>
            <button
              onClick={() => {
                if (!isRecording && !isAnalyzing) {
                  setCurrentUser(null);
                }
              }}
              title="Log Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ====================================================================
          MAIN CONTENT AREA
         ==================================================================== */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-7">
          {activePage === 'dashboard' && (
            <DashboardPage
              currentUser={currentUser}
              deviceConnected={deviceConnected}
              setDeviceConnected={setDeviceConnected}
              batteryLevel={batteryLevel}
              onStartNewSession={() => setActivePage('monitoring')}
            />
          )}

          {activePage === 'monitoring' && (
            <LiveMonitoringPage
              deviceConnected={deviceConnected}
              setDeviceConnected={setDeviceConnected}
              batteryLevel={batteryLevel}
              isRecording={isRecording}
              elapsedSeconds={elapsedSeconds}
              isAnalyzing={isAnalyzing}
              monitoringNotice={monitoringNotice}
              onStartSession={handleStartSession}
              onStopSession={handleStopSession}
            />
          )}

          {activePage === 'result' && (
            <AnalysisResultPage
              session={currentSession}
              showVaDetail={showVaDetail}
              setShowVaDetail={setShowVaDetail}
              showConfidenceDetail={showConfidenceDetail}
              setShowConfidenceDetail={setShowConfidenceDetail}
              onReturnDashboard={() => setActivePage('dashboard')}
              onViewHistory={() => setActivePage('history')}
              onOpenResources={(cat) => {
                setResourceCategory(cat);
                setActivePage('resources');
              }}
            />
          )}

          {activePage === 'resources' && (
            <WellbeingResourcesPage
              selectedCategory={resourceCategory}
              setSelectedCategory={setResourceCategory}
              selectedResourceModal={selectedResourceModal}
              setSelectedResourceModal={setSelectedResourceModal}
            />
          )}

          {activePage === 'history' && (
            <SessionHistoryPage
              sessions={sessions}
              activeDayKey={activeDayKey}
              setActiveDayKey={setActiveDayKey}
              onSelectSession={(sessionId) => {
                setSelectedSessionId(sessionId);
                setActivePage('result');
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
}

// ============================================================================
// PAGE 1: MAIN DASHBOARD (3 EXPLAINER CARDS + FIXED EMBEDDED VIDEO)
// ============================================================================

function DashboardPage({
  currentUser,
  deviceConnected,
  setDeviceConnected,
  batteryLevel,
  onStartNewSession
}) {
  // Change this embed URL anytime in code to put your own Valence-Arousal presentation video
  const VA_EXPLAINER_VIDEO_URL = 'https://www.youtube.com/embed/2-3M6V3F37g';

  return (
    <div className="space-y-7">
      {/* Top Welcome & Primary Action Card */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-lg shadow-indigo-900/5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>EEG Emotional Self-Awareness</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Welcome back, {currentUser.username}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              Discover what your brainwaves say about your mood. Start a quick session with your
              Muse 2 headband to reflect on your emotional state and explore helpful wellbeing
              activities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <button
              onClick={onStartNewSession}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              <span>Start New Session</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between sm:justify-end gap-3 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                {deviceConnected ? (
                  <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5 text-slate-400" />
                )}
                Muse 2: {deviceConnected ? `Connected (${batteryLevel}%)` : 'Disconnected'}
              </span>
              <button
                onClick={() => setDeviceConnected(!deviceConnected)}
                className="text-indigo-600 hover:text-indigo-800 font-semibold underline-offset-2 hover:underline cursor-pointer"
              >
                {deviceConnected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Center Section: Engaging 3-Card Guide Above Fixed Video Player */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-lg shadow-indigo-900/5 space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Quick Guide · How Emora Works</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Understanding EEG & the Valence–Arousal (VA) Model
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            A simple look at how Emora reads brainwave patterns and maps them into clear,
            easy-to-understand emotional states.
          </p>
        </div>

        {/* 3 Clean Educational Cards Above Video */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-3xl bg-gradient-to-br from-indigo-50/80 to-white border border-indigo-100 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Activity className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">1. What is EEG?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Electroencephalography (EEG)</strong> safely measures tiny natural electrical
              signals from your brain using the Muse 2 headband—no discomfort, just real-time
              brainwave rhythm tracking.
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-gradient-to-br from-sky-50/80 to-white border border-sky-100 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-sm">
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">2. What is the VA Model?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The <strong>Valence–Arousal Model</strong> maps emotions on two simple scales:{' '}
              <strong>Valence</strong> (how pleasant or unpleasant you feel) and{' '}
              <strong>Arousal</strong> (how calm or energized your mind is).
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-50/80 to-white border border-emerald-100 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">3. What Does Emora Do?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Emora translates your EEG session into one of <strong>four emotional quadrants</strong>{' '}
              and suggests simple, non-diagnostic wellbeing activities to help you reflect and
              recharge.
            </p>
          </div>
        </div>

        {/* Video Player & Four Quadrants Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm">
              <iframe
                src={VA_EXPLAINER_VIDEO_URL}
                title="Understanding the Valence-Arousal Model"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Video className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Four Emotional Quadrants</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Watch the short video on the left to see how every feeling fits into one of these
              four everyday states:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-emerald-800 block">Positive-High</span>
                  <span className="text-[11px] text-slate-600">Joy, Excitement, Alertness</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
              </div>

              <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200/70 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-sky-800 block">Positive-Low</span>
                  <span className="text-[11px] text-slate-600">Calmness, Relaxation, Peace</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shrink-0" />
              </div>

              <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-rose-800 block">Negative-High</span>
                  <span className="text-[11px] text-slate-600">Stress, Anxiety, Tension</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
              </div>

              <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/70 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-indigo-800 block">Negative-Low</span>
                  <span className="text-[11px] text-slate-600">Fatigue, Boredom, Low Energy</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 2: LIVE EMOTION MONITORING (4-CHANNEL MUSE 2 EEG STREAM)
// ============================================================================

function LiveMonitoringPage({
  deviceConnected,
  setDeviceConnected,
  batteryLevel,
  isRecording,
  elapsedSeconds,
  isAnalyzing,
  monitoringNotice,
  onStartSession,
  onStopSession
}) {
  const canvasRef = useRef(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const channels = [
      { name: 'TP9 (Left Temporal)', color: '#4f46e5', freq: 0.045, amp: 18 },
      { name: 'AF7 (Left Frontal)', color: '#0ea5e9', freq: 0.062, amp: 15 },
      { name: 'AF8 (Right Frontal)', color: '#10b981', freq: 0.055, amp: 16 },
      { name: 'TP10 (Right Temporal)', color: '#8b5cf6', freq: 0.048, amp: 18 }
    ];

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      const rowHeight = height / 4;
      channels.forEach((ch, idx) => {
        const centerY = rowHeight * idx + rowHeight / 2;

        if (idx > 0) {
          ctx.beginPath();
          ctx.strokeStyle = '#f1f5f9';
          ctx.lineWidth = 1;
          ctx.moveTo(0, rowHeight * idx);
          ctx.lineTo(width, rowHeight * idx);
          ctx.stroke();
        }

        ctx.fillStyle = '#475569';
        ctx.font = '600 11px Inter, system-ui, sans-serif';
        ctx.fillText(ch.name, 14, rowHeight * idx + 20);

        ctx.beginPath();
        ctx.strokeStyle = isRecording ? ch.color : '#cbd5e1';
        ctx.lineWidth = 1.75;

        for (let x = 155; x < width - 16; x += 2) {
          const t = x * ch.freq + phaseRef.current + idx * 1.4;
          const activeAmp = isRecording ? ch.amp : 2;
          const wave =
            Math.sin(t) * activeAmp * 0.6 +
            Math.sin(t * 2.3) * activeAmp * 0.28 +
            Math.cos(t * 0.7) * activeAmp * 0.2;
          const y = centerY + wave;
          if (x === 155) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      if (isRecording) {
        phaseRef.current += 0.14;
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isRecording]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Live Emotion Monitoring
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Stream 4-channel EEG brainwave signals from your Muse 2 headband for Valence–Arousal
            analysis.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-xl border border-slate-200/80 shadow-sm">
          <button
            onClick={() => !isRecording && setDeviceConnected(!deviceConnected)}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg cursor-pointer ${
              deviceConnected
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {deviceConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {deviceConnected ? 'Muse 2 Connected' : 'Disconnected'}
          </button>

          <div className="h-4 w-px bg-slate-200" />

          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <BatteryCharging className="w-4 h-4 text-emerald-600" />
            <span>{deviceConnected ? `${batteryLevel}%` : '--'}</span>
          </div>
        </div>
      </div>

      {monitoringNotice && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
          {monitoringNotice}
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-lg shadow-indigo-900/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-3xl flex items-center justify-center ${
                isRecording
                  ? 'bg-rose-50 text-rose-600'
                  : isAnalyzing
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              <Activity className={`w-6 h-6 ${isRecording ? 'animate-pulse' : ''}`} />
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-base font-bold text-slate-900">
                  {isAnalyzing
                    ? 'Analyzing EEG Features...'
                    : isRecording
                    ? 'EEG Monitoring in Progress'
                    : 'Ready to Record Session'}
                </span>
                {isRecording && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    LIVE
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {isRecording
                  ? 'Sit comfortably and remain relaxed. Predicted emotion will be calculated after you stop the session.'
                  : 'Press Start Session to begin recording 256 Hz EEG signals across TP9, AF7, AF8, and TP10.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-center min-w-[104px]">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                Duration
              </span>
              <span className="text-lg font-mono font-bold text-slate-900">
                {formatDuration(elapsedSeconds)}
              </span>
            </div>

            {!isRecording ? (
              <button
                onClick={onStartSession}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold shadow-lg shadow-indigo-900/5 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Start Session</span>
              </button>
            ) : (
              <button
                onClick={onStopSession}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-lg shadow-indigo-900/5 transition-all cursor-pointer"
              >
                <Square className="w-4 h-4" />
                <span>Stop Session</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Real-Time 4-Channel EEG Stream (Simulated Demo Signal)
            </span>
            <span className="text-xs text-slate-400">256 Hz · Bandpass 1–45 Hz</span>
          </div>
          <div className="w-full h-72 rounded-xl border border-slate-200 bg-slate-50/40 overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 3: ANALYSIS RESULT & EMOTIONAL FEEDBACK
// ============================================================================

function AnalysisResultPage({
  session,
  showVaDetail,
  setShowVaDetail,
  showConfidenceDetail,
  setShowConfidenceDetail,
  onReturnDashboard,
  onViewHistory,
  onOpenResources
}) {
  const categoryData = VA_CATEGORIES[session.category];

  const rotatedActivities = useMemo(() => {
    const list = categoryData.activitySuggestions;
    const offset = session.suggestionIndex % list.length;
    return [...list.slice(offset), ...list.slice(0, offset)].slice(0, 3);
  }, [categoryData, session.suggestionIndex]);

  const posX = Math.min(92, Math.max(8, ((session.valenceScore - 1) / 9) * 100));
  const posY = Math.min(92, Math.max(8, 100 - ((session.arousalScore - 1) / 9) * 100));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Analysis Complete
          </span>
          <span className="text-xs text-slate-500">
            Session {session.id} · {session.date}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowVaDetail(!showVaDetail)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              showVaDetail
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {showVaDetail ? 'Hide VA Position' : 'View VA Position'}
          </button>
          <button
            onClick={() => setShowConfidenceDetail(!showConfidenceDetail)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              showConfidenceDetail
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {showConfidenceDetail ? 'Hide Confidence' : 'View Classification Confidence'}
          </button>
        </div>
      </div>

      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-lg shadow-indigo-900/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Predicted Valence–Arousal Category
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                {session.category}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryData.badgeBg}`}
              >
                {categoryData.quadrantTitle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <span className="text-slate-400 block">Valence Dimension</span>
                <span className="font-bold text-slate-800">
                  {categoryData.valenceLabel} ({session.valenceScore} / 10)
                </span>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <span className="text-slate-400 block">Arousal Dimension</span>
                <span className="font-bold text-slate-800">
                  {categoryData.arousalLabel} ({session.arousalScore} / 10)
                </span>
              </div>
              {showConfidenceDetail && (
                <div className="px-3.5 py-2 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs">
                  <span className="text-indigo-500 block">Model Confidence</span>
                  <span className="font-bold text-indigo-800">{session.confidence}%</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Possible Emotional Experiences
              </h2>
              <div className="flex flex-wrap gap-2 mb-2">
                {categoryData.experiences.map((exp) => (
                  <span
                    key={exp}
                    className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                  >
                    {exp}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Note: These represent possible associated emotional experiences within the{' '}
                {categoryData.label} quadrant, not individually detected emotions or a medical
                assessment.
              </p>
            </div>
          </div>

          {showVaDetail && (
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-60 h-60 rounded-3xl bg-slate-50 border border-slate-200 p-4">
                <div className="absolute inset-y-4 left-1/2 w-px bg-slate-300" />
                <div className="absolute inset-x-4 top-1/2 h-px bg-slate-300" />

                <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">
                  HIGH AROUSAL
                </span>
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">
                  LOW AROUSAL
                </span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                  NEG
                </span>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                  POS
                </span>

                <span className="absolute top-6 left-4 text-[10px] font-semibold text-slate-400">
                  Negative-High
                </span>
                <span className="absolute top-6 right-4 text-[10px] font-semibold text-slate-400">
                  Positive-High
                </span>
                <span className="absolute bottom-6 left-4 text-[10px] font-semibold text-slate-400">
                  Negative-Low
                </span>
                <span className="absolute bottom-6 right-4 text-[10px] font-semibold text-slate-400">
                  Positive-Low
                </span>

                <div
                  className={`absolute w-4 h-4 -ml-2 -mt-2 rounded-full ${categoryData.dotColor} ring-4 ring-white shadow-sm`}
                  style={{ left: `${posX}%`, top: `${posY}%` }}
                  title={`Valence ${session.valenceScore}, Arousal ${session.arousalScore}`}
                />
              </div>
              <span className="text-[11px] text-slate-400 mt-2">
                Predicted Quadrant Position (V: {session.valenceScore}, A: {session.arousalScore})
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-lg shadow-indigo-900/5">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Understand Your Emotion</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{categoryData.understanding}</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-lg shadow-indigo-900/5">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900">What Can You Do?</h2>
          </div>
          <ul className="space-y-2">
            {categoryData.whatCanYouDo.map((tip, idx) => (
              <li key={idx} className="text-sm text-slate-600 flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 shrink-0" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-lg shadow-indigo-900/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
              Suggested Next Steps
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              {categoryData.activitySectionTitle}
            </h2>
          </div>
          <button
            onClick={() => onOpenResources(session.category)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            <span>Explore {categoryData.label} Resource Library</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rotatedActivities.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">{item.title}</span>
                  <span className="text-[11px] font-medium text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                    {item.duration}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          onClick={onReturnDashboard}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
        >
          ← Return to Dashboard
        </button>
        <button
          onClick={onViewHistory}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          View Session History →
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 4: WELLBEING RESOURCE LIBRARY
// ============================================================================

function WellbeingResourcesPage({
  selectedCategory,
  setSelectedCategory,
  selectedResourceModal,
  setSelectedResourceModal
}) {
  const categoryTabs = ['POSITIVE-HIGH', 'POSITIVE-LOW', 'NEGATIVE-HIGH', 'NEGATIVE-LOW'];

  const categorySubTopics = {
    'POSITIVE-HIGH': 'Creative activities · Gratitude exercises · Uplifting and inspirational content',
    'POSITIVE-LOW': 'Guided mindfulness · Relaxation activities · Peaceful nature videos',
    'NEGATIVE-HIGH': 'Guided breathing exercises · Grounding techniques · Progressive muscle relaxation',
    'NEGATIVE-LOW': 'Gentle movement activities · Beginner hobby tutorials · Simple creative activities'
  };

  const visibleResources = WELLBEING_RESOURCES.filter(
    (res) => res.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Wellbeing Resources</h1>
        <p className="text-sm text-slate-500 mt-1">
          Browse self-guided wellbeing exercises, practical tutorials, and calming videos organized
          by the four Valence–Arousal quadrants.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-lg shadow-indigo-900/5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {categoryTabs.map((catKey) => {
            const cat = VA_CATEGORIES[catKey];
            const isSelected = selectedCategory === catKey;

            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50/80 border-indigo-300 shadow-sm'
                    : 'bg-slate-50/50 border-slate-200/80 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs font-bold ${
                      isSelected ? 'text-indigo-800' : 'text-slate-800'
                    }`}
                  >
                    {cat.label}
                  </span>
                  <span className={`w-2.5 h-2.5 rounded-full ${cat.dotColor}`} />
                </div>
                <span className="text-[11px] text-slate-500 block">
                  {cat.valenceLabel.split(' ')[0]} · {cat.arousalLabel.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>
            <strong className="text-slate-700">Focus Areas:</strong>{' '}
            {categorySubTopics[selectedCategory]}
          </span>
          <span className="hidden sm:inline text-slate-400">
            {visibleResources.length} resources available
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {visibleResources.map((resource) => {
          const cat = VA_CATEGORIES[resource.category];
          const isVideo = resource.actionType === 'video';

          return (
            <div
              key={resource.id}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-lg shadow-indigo-900/5 flex flex-col justify-between hover:border-indigo-200 transition-all"
            >
              <div>
                <div
                  className={`h-32 bg-gradient-to-br ${resource.accentGradient} p-5 flex flex-col justify-between text-white relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-semibold">
                      {resource.subType}
                    </span>
                    {resource.duration && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium bg-black/15 px-2 py-0.5 rounded-md">
                        <Clock className="w-3 h-3" />
                        {resource.duration}
                      </span>
                    )}
                  </div>

                  <div className="z-10 flex items-center gap-2">
                    {isVideo ? (
                      <Play className="w-5 h-5 fill-white/90" />
                    ) : (
                      <ListChecks className="w-5 h-5" />
                    )}
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                      {isVideo ? 'External Video Guide' : 'Step-by-Step Activity'}
                    </span>
                  </div>

                  <div className="w-24 h-24 rounded-full bg-white/10 absolute -bottom-8 -right-6" />
                </div>

                <div className="p-5">
                  <span
                    className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-md border mb-2 ${cat.badgeBg}`}
                  >
                    {cat.label}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {resource.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {resource.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedResourceModal(resource)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isVideo ? (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Watch Video</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Activity</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedResourceModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  {selectedResourceModal.subType} · {selectedResourceModal.duration}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  {selectedResourceModal.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedResourceModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedResourceModal.description}
            </p>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 space-y-2.5">
              <span className="text-xs font-bold text-slate-800 block">
                Simple Step-by-Step Instructions
              </span>
              <ol className="space-y-2">
                {selectedResourceModal.instructions.map((step, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-[11px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setSelectedResourceModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              {selectedResourceModal.externalUrl && (
                <a
                  href={selectedResourceModal.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PAGE 5: SESSION HISTORY & WEEKLY VA MOOD TRACKER
// ============================================================================

function SessionHistoryPage({
  sessions,
  activeDayKey,
  setActiveDayKey,
  onSelectSession
}) {
  const dailyAverages = useMemo(() => {
    return WEEK_DAYS_CONFIG.map((dayCfg) => {
      const daySessions = sessions.filter((s) => s.dayOfWeek === dayCfg.key);
      if (daySessions.length === 0) {
        return {
          ...dayCfg,
          count: 0,
          avgValence: null,
          avgArousal: null,
          category: null
        };
      }

      const sumValence = daySessions.reduce((acc, s) => acc + s.valenceScore, 0);
      const sumArousal = daySessions.reduce((acc, s) => acc + s.arousalScore, 0);
      const avgValence = Number((sumValence / daySessions.length).toFixed(1));
      const avgArousal = Number((sumArousal / daySessions.length).toFixed(1));
      const category = getCategoryFromScores(avgValence, avgArousal);

      return {
        ...dayCfg,
        count: daySessions.length,
        avgValence,
        avgArousal,
        category
      };
    });
  }, [sessions]);

  const selectedDayInfo =
    dailyAverages.find((d) => d.key === activeDayKey) ||
    dailyAverages.find((d) => d.count > 0) ||
    dailyAverages[0];

  const categoryCounts = useMemo(() => {
    const counts = {
      'POSITIVE-HIGH': 0,
      'POSITIVE-LOW': 0,
      'NEGATIVE-HIGH': 0,
      'NEGATIVE-LOW': 0
    };
    sessions.forEach((s) => {
      if (counts[s.category] !== undefined) counts[s.category] += 1;
    });
    return counts;
  }, [sessions]);

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Session History</h1>
        <p className="text-sm text-slate-500 mt-1">
          Review your weekly Valence–Arousal coordinates and revisit detailed analysis results
          from past monitoring sessions.
        </p>
      </div>

      {/* Weekly VA Mood Tracker */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-lg shadow-indigo-900/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>7-Day Coordinate Overview</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">Weekly VA Mood Tracker</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Each daily marker plots the mean Valence (X-axis) and mean Arousal (Y-axis) from all
              completed sessions on that day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200/70">
            {dailyAverages.map((day) => (
              <button
                key={day.key}
                onClick={() => day.count > 0 && setActiveDayKey(day.key)}
                disabled={day.count === 0}
                className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  day.count === 0
                    ? 'opacity-40 cursor-not-allowed text-slate-400'
                    : selectedDayInfo?.key === day.key
                    ? 'bg-white shadow-sm text-slate-900 ring-1 ring-slate-200 cursor-pointer'
                    : 'text-slate-600 hover:text-slate-900 cursor-pointer'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: day.color }}
                />
                <span>{day.key}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[440px] aspect-square bg-slate-50/70 rounded-3xl border border-slate-200 p-6 select-none">
              <div className="absolute top-6 left-6 right-1/2 bottom-1/2 bg-rose-50/35 rounded-tl-xl pointer-events-none" />
              <div className="absolute top-6 left-1/2 right-6 bottom-1/2 bg-emerald-50/35 rounded-tr-xl pointer-events-none" />
              <div className="absolute top-1/2 left-6 right-1/2 bottom-6 bg-indigo-50/35 rounded-bl-xl pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 right-6 bottom-6 bg-sky-50/35 rounded-br-xl pointer-events-none" />

              <div className="absolute inset-y-6 left-1/2 w-0.5 bg-slate-300" />
              <div className="absolute inset-x-6 top-1/2 h-0.5 bg-slate-300" />

              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[11px] font-bold tracking-wide text-slate-600">
                High Arousal (10)
              </span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[11px] font-bold tracking-wide text-slate-600">
                Low Arousal (1)
              </span>

              <span className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-bold tracking-wide text-slate-600">
                Negative (1)
              </span>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 text-[11px] font-bold tracking-wide text-slate-600">
                Positive (10)
              </span>

              <span className="absolute top-8 left-8 text-xs font-bold text-rose-700/80">
                Negative-High
              </span>
              <span className="absolute top-8 right-8 text-xs font-bold text-emerald-700/80">
                Positive-High
              </span>
              <span className="absolute bottom-8 left-8 text-xs font-bold text-indigo-700/80">
                Negative-Low
              </span>
              <span className="absolute bottom-8 right-8 text-xs font-bold text-sky-700/80">
                Positive-Low
              </span>

              <div className="absolute inset-6">
                {dailyAverages.map((day) => {
                  if (day.count === 0) return null;

                  const leftPct = Math.min(94, Math.max(6, ((day.avgValence - 1) / 9) * 100));
                  const topPct = Math.min(94, Math.max(6, 100 - ((day.avgArousal - 1) / 9) * 100));
                  const isSelected = selectedDayInfo?.key === day.key;

                  return (
                    <button
                      key={day.key}
                      onMouseEnter={() => setActiveDayKey(day.key)}
                      onClick={() => setActiveDayKey(day.key)}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        backgroundColor: day.color
                      }}
                      className={`absolute -ml-3.5 -mt-3.5 w-7 h-7 rounded-full text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-md transition-transform cursor-pointer ${
                        isSelected ? 'scale-125 ring-4 ring-slate-900/15 z-20' : 'hover:scale-110 z-10'
                      }`}
                      title={`${day.label}: Valence ${day.avgValence}, Arousal ${day.avgArousal}`}
                    >
                      {day.key.slice(0, 2)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: selectedDayInfo?.color || '#64748b' }}
                  />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {selectedDayInfo?.label}
                    </h3>
                    <span className="text-xs text-slate-500">{selectedDayInfo?.dateLabel}</span>
                  </div>
                </div>

                {selectedDayInfo?.category && (
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      VA_CATEGORIES[selectedDayInfo.category].badgeBg
                    }`}
                  >
                    {VA_CATEGORIES[selectedDayInfo.category].label}
                  </span>
                )}
              </div>

              {selectedDayInfo && selectedDayInfo.count > 0 ? (
                <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-200/70">
                  <div className="bg-white p-3 rounded-xl border border-slate-200/60">
                    <span className="text-[11px] text-slate-400 block">Sessions</span>
                    <span className="text-lg font-bold text-slate-900">
                      {selectedDayInfo.count}
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200/60">
                    <span className="text-[11px] text-slate-400 block">Avg Valence</span>
                    <span className="text-lg font-bold text-slate-900">
                      {selectedDayInfo.avgValence}
                      <span className="text-xs font-normal text-slate-400">/10</span>
                    </span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200/60">
                    <span className="text-[11px] text-slate-400 block">Avg Arousal</span>
                    <span className="text-lg font-bold text-slate-900">
                      {selectedDayInfo.avgArousal}
                      <span className="text-xs font-normal text-slate-400">/10</span>
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 pt-2">
                  No completed monitoring sessions recorded on this day.
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-800">How daily coordinates are calculated:</strong>{' '}
              Hover or click any daily marker on the plane to inspect that day’s mean Valence and
              mean Arousal computed separately from all completed sessions.
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-lg shadow-indigo-900/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Category Distribution</h2>
          </div>
          <span className="text-xs text-slate-400">{sessions.length} total recorded sessions</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.keys(VA_CATEGORIES).map((catKey) => {
            const cat = VA_CATEGORIES[catKey];
            const count = categoryCounts[catKey] || 0;
            const pct = sessions.length > 0 ? Math.round((count / sessions.length) * 100) : 0;

            return (
              <div
                key={catKey}
                className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/70"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-slate-700">{cat.label}</span>
                  <span className={`w-2.5 h-2.5 rounded-full ${cat.dotColor}`} />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-bold text-slate-900">{count}</span>
                  <span className="text-xs text-slate-400">{pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200/80 rounded-full mt-2 overflow-hidden">
                  <div className={`h-full ${cat.dotColor}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-lg shadow-indigo-900/5">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Previous Monitoring Sessions</h2>
          <span className="text-xs text-slate-500">
            Select any session to view its full analysis & feedback
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">Session ID</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">VA Scores</th>
                <th className="py-3.5 px-4">Predicted Category</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sessions.map((session) => {
                const cat = VA_CATEGORIES[session.category];
                return (
                  <tr
                    key={session.id}
                    onClick={() => onSelectSession(session.id)}
                    className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-6 font-mono text-xs font-bold text-slate-800">
                      {session.id}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-600">{session.date}</td>
                    <td className="py-4 px-4 text-xs font-medium text-slate-700">
                      {formatDuration(session.durationSeconds)}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-500">
                      V: {session.valenceScore} · A: {session.arousalScore}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cat.badgeBg}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${cat.dotColor}`} />
                        {session.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800">
                        View Result
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}