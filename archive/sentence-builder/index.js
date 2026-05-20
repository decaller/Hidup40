import React, { useState, useEffect } from 'react';
import { Reorder, motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw, ArrowRight, Sparkles, Trophy, Shuffle, HelpCircle } from 'lucide-react';

const LEVELS = [
  {
    id: 1,
    title: "Level 1: Opening of Quran",
    description: "Arrange words to construct the translation of 'Bismillahir Rahmanir Rahim'",
    initialWords: ["name", "In", "the", "Allah", "of"],
    correctOrder: ["In", "the", "name", "of", "Allah"],
    meaning: "In the name of Allah"
  },
  {
    id: 2,
    title: "Level 2: The Core Creed",
    description: "Arrange the fundamental declaration of Tawhid (La ilaha illallah)",
    initialWords: ["but", "God", "is", "There", "no", "Allah"],
    correctOrder: ["There", "is", "no", "God", "but", "Allah"],
    meaning: "There is no God but Allah"
  },
  {
    id: 3,
    title: "Level 3: Divine Wisdom",
    description: "Arrange this beautiful Islamic proverb regarding mindfulness",
    initialWords: ["Allah", "He", "you", "know", "sees", "that"],
    correctOrder: ["know", "that", "Allah", "sees", "you"],
    meaning: "Know that Allah sees you"
  }
];

export default function SentenceBuilderGame() {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const currentLevel = LEVELS[currentLevelIdx];
  
  const [words, setWords] = useState([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Initialize level
  useEffect(() => {
    // Shuffle words to make sure they aren't correct initially
    let shuffled = [...currentLevel.initialWords];
    // Simple deterministic shuffle or simple swap
    while (JSON.stringify(shuffled) === JSON.stringify(currentLevel.correctOrder)) {
      shuffled.sort(() => Math.random() - 0.5);
    }
    setWords(shuffled);
    setIsCorrect(false);
    setHasChecked(false);
    setShowHint(false);
  }, [currentLevelIdx]);

  // Check if current order is correct
  const checkSentence = () => {
    const correct = JSON.stringify(words) === JSON.stringify(currentLevel.correctOrder);
    setIsCorrect(correct);
    setHasChecked(true);
  };

  const handleNextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
    } else {
      // Loop back to Level 1
      setCurrentLevelIdx(0);
    }
  };

  const handleReset = () => {
    let shuffled = [...currentLevel.initialWords];
    while (JSON.stringify(shuffled) === JSON.stringify(currentLevel.correctOrder)) {
      shuffled.sort(() => Math.random() - 0.5);
    }
    setWords(shuffled);
    setIsCorrect(false);
    setHasChecked(false);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col items-center justify-start p-4 md:p-8 font-sans">
      {/* Premium Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl text-center mb-8"
      >
        <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold rounded-full uppercase tracking-wider">
          Framer Motion Showcase
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-3 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Sentence Builder
        </h1>
        <p className="text-slate-400 mt-2 text-sm md:text-base max-w-xl mx-auto">
          Interactive card rearranging game styled with custom shadcn-style cards and smooth physics!
        </p>
      </motion.div>

      {/* Main Game Container */}
      <div className="w-full max-w-3xl bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative background light */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Level & Controls Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              {currentLevel.title}
            </h2>
            <p className="text-slate-400 text-xs mt-1 md:text-sm">
              {currentLevel.description}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="p-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl transition duration-200 cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Shuffle Cards"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
            <button
              onClick={() => setShowHint(prev => !prev)}
              className="p-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl transition duration-200 cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showHint ? "Hide Hint" : "Hint"}
            </button>
          </div>
        </div>

        {/* Hint Box */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-xl p-4 mb-6 text-sm text-center italic"
            >
              Meaning: "{currentLevel.meaning}"
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Reorder Drag Board Zone */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-8 mb-8 min-h-[140px] flex items-center justify-center relative">
          <div className="absolute inset-0 border border-dashed border-slate-800 rounded-2xl pointer-events-none" />
          
          <Reorder.Group 
            axis="x" 
            values={words} 
            onReorder={setWords} 
            className="flex flex-wrap items-center justify-center gap-3 w-full"
          >
            {words.map((word) => (
              <Reorder.Item 
                key={word} 
                value={word}
                className="cursor-grab active:cursor-grabbing select-none"
                whileDrag={{ scale: 1.08, rotate: -2, zIndex: 50 }}
              >
                {/* Premium Shadcn-style Glass Card */}
                <div className="px-5 py-4 bg-slate-900 border border-slate-700 hover:border-indigo-500/50 rounded-xl shadow-lg transition duration-150 flex items-center justify-center font-medium text-base text-slate-100 hover:shadow-indigo-500/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                  <span className="relative z-10">{word}</span>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>

        {/* Feedback Messages */}
        <AnimatePresence mode="wait">
          {hasChecked && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8"
            >
              {isCorrect ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
                      <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-emerald-400">MasyaAllah, Correct!</h4>
                      <p className="text-slate-300 text-xs md:text-sm mt-0.5">
                        "{words.join(" ")}" is the perfect sentence translation!
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleNextLevel}
                    className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-xl transition duration-200 cursor-pointer shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 text-sm"
                  >
                    Next Level
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rose-500/20 text-rose-400 rounded-xl">
                      <RotateCcw className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-rose-400">Not Quite Right!</h4>
                      <p className="text-slate-300 text-xs md:text-sm mt-0.5">
                        Try rearranging the cards and try checking it again!
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-5 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold rounded-xl transition duration-200 cursor-pointer flex items-center justify-center gap-1.5 text-sm"
                  >
                    Reset Order
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Button Bar */}
        {!isCorrect && (
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={checkSentence}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white font-bold rounded-2xl transition duration-200 cursor-pointer shadow-lg shadow-purple-500/30 flex items-center gap-2 text-base"
            >
              <CheckCircle2 className="w-5 h-5" />
              Check Sentence
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}
