import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Trophy, RefreshCw, HelpCircle, ArrowRight, CheckCircle, Plus, GripHorizontal, X } from 'lucide-react';

const GAME_LEVELS = [
  {
    id: 1,
    title: "Level 1: The Divine Beginning",
    description: "Drag cards into the Drop Zone to translate 'Bismillahir Rahmanir Rahim'",
    targetSentence: "In the name of Allah",
    targetScore: 90,
    words: [
      { id: "w1", text: "In", points: 10, type: "preposition" },
      { id: "w2", text: "the", points: 5, type: "article" },
      { id: "w3", text: "name", points: 15, type: "noun" },
      { id: "w4", text: "of", points: 10, type: "preposition" },
      { id: "w5", text: "Allah", points: 50, type: "deity" },
      { id: "w6", text: "Praise", points: 20, type: "noun" }, // decoy
      { id: "w7", text: "Merciful", points: 25, type: "adjective" } // decoy
    ]
  },
  {
    id: 2,
    title: "Level 2: The Path of Knowledge",
    description: "Construct the holy saying: 'Seek knowledge from cradle to grave'",
    targetSentence: "Seek knowledge from cradle to grave",
    targetScore: 130,
    words: [
      { id: "w8", text: "Seek", points: 15, type: "verb" },
      { id: "w9", text: "knowledge", points: 35, type: "noun" },
      { id: "w10", text: "from", points: 10, type: "preposition" },
      { id: "w11", text: "cradle", points: 25, type: "noun" },
      { id: "w12", text: "to", points: 10, type: "preposition" },
      { id: "w13", text: "grave", points: 35, type: "noun" },
      { id: "w14", text: "wealth", points: 20, type: "noun" }, // decoy
      { id: "w15", text: "gold", points: 30, type: "noun" } // decoy
    ]
  },
  {
    id: 3,
    title: "Level 3: Universal Proverb",
    description: "Build the wisdom: 'Purity is half of faith'",
    targetSentence: "Purity is half of faith",
    targetScore: 100,
    words: [
      { id: "w16", text: "Purity", points: 30, type: "noun" },
      { id: "w17", text: "is", points: 10, type: "verb" },
      { id: "w18", text: "half", points: 20, type: "noun" },
      { id: "w19", text: "of", points: 10, type: "preposition" },
      { id: "w20", text: "faith", points: 30, type: "noun" },
      { id: "w21", text: "prayer", points: 25, type: "noun" }, // decoy
      { id: "w22", text: "action", points: 20, type: "noun" } // decoy
    ]
  }
];

export function App() {
  const [levelIdx, setLevelIdx] = useState(0);
  const currentLevel = GAME_LEVELS[levelIdx];

  const [deck, setDeck] = useState([]);
  const [dropZone, setDropZone] = useState([]);
  const [score, setScore] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  const dropZoneRef = useRef(null);

  // Initialize Level
  useEffect(() => {
    // Shuffle words for the deck
    const shuffled = [...currentLevel.words].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setDropZone([]);
    setScore(0);
    setIsSuccess(false);
    setShowHint(false);
  }, [levelIdx]);

  // Calculate score whenever dropZone changes
  useEffect(() => {
    const totalScore = dropZone.reduce((sum, card) => sum + card.points, 0);
    setScore(totalScore);

    // Check sentence correctness
    const currentSentence = dropZone.map(c => c.text).join(" ");
    if (currentSentence === currentLevel.targetSentence) {
      setIsSuccess(true);
    } else {
      setIsSuccess(false);
    }
  }, [dropZone]);

  // Click card to toggle between deck and dropzone (premium accessibility alternative)
  const handleCardClick = (card, fromDeck) => {
    if (isSuccess) return;

    if (fromDeck) {
      setDeck(prev => prev.filter(c => c.id !== card.id));
      setDropZone(prev => [...prev, card]);
    } else {
      setDropZone(prev => prev.filter(c => c.id !== card.id));
      setDeck(prev => [...prev, card]);
    }
  };

  // Reorder dropzone items
  const moveDropZoneItem = (dragIndex, hoverIndex) => {
    const newItems = [...dropZone];
    const draggedItem = newItems[dragIndex];
    newItems.splice(dragIndex, 1);
    newItems.splice(hoverIndex, 0, draggedItem);
    setDropZone(newItems);
  };

  // Drag end handler
  const handleDragEnd = (event, info, card) => {
    if (isSuccess) return;

    // Check if card was dragged upwards into the drop zone area
    // dropZoneRef gives us physical coordinate constraints
    if (dropZoneRef.current) {
      const rect = dropZoneRef.current.getBoundingClientRect();
      const clientY = info.point.y;
      const clientX = info.point.x;

      const isInsideDropZone = 
        clientY >= rect.top && 
        clientY <= rect.bottom && 
        clientX >= rect.left && 
        clientX <= rect.right;

      if (isInsideDropZone) {
        // Move from deck to dropzone
        setDeck(prev => prev.filter(c => c.id !== card.id));
        // Add to dropzone if not already there
        if (!dropZone.some(c => c.id === card.id)) {
          setDropZone(prev => [...prev, card]);
        }
      }
    }
  };

  const handleNextLevel = () => {
    if (levelIdx < GAME_LEVELS.length - 1) {
      setLevelIdx(prev => prev + 1);
    } else {
      setLevelIdx(0); // restart
    }
  };

  const handleReset = () => {
    const shuffled = [...currentLevel.words].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setDropZone([]);
    setIsSuccess(false);
  };

  const getColorClass = (type) => {
    switch (type) {
      case 'noun': return 'border-l-4 border-blue-500';
      case 'verb': return 'border-l-4 border-purple-500';
      case 'deity': return 'border-l-4 border-emerald-500 shadow-emerald-500/10';
      case 'preposition': return 'border-l-4 border-amber-500';
      case 'article': return 'border-l-4 border-rose-500';
      default: return 'border-l-4 border-slate-500';
    }
  };

  return (
    <div className="dark min-h-screen w-full bg-background text-foreground font-sans selection:bg-primary/30 flex flex-col p-4 md:p-8">
      {/* Cyber Brutalist Navigation Header */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between border-b border-primary/20 pb-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 border border-primary flex items-center justify-center font-bold text-lg text-primary select-none">
            LC
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-wider text-primary">LexiCore</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest -mt-0.5">Word Arranger V4</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-card border border-border px-3 py-1.5 flex items-center gap-2 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>Score: <span className="text-primary font-bold">{score}</span></span>
          </div>
          <button 
            onClick={handleReset}
            className="p-2 bg-secondary border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition duration-150"
            title="Reset Board"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Game Layout */}
      <main className="w-full max-w-4xl mx-auto grid grid-cols-1 gap-6 flex-1">
        
        {/* Game Stats & Prompt Card */}
        <section className="bg-card border border-border p-6 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
          <div>
            <span className="text-[10px] bg-primary/10 border border-primary/20 text-primary font-black px-2 py-0.5 uppercase tracking-wider">
              {currentLevel.title}
            </span>
            <h2 className="text-2xl font-black mt-2 text-slate-100 uppercase tracking-wide">
              Construct the Sentence
            </h2>
            <p className="text-muted-foreground text-sm mt-1 max-w-xl">
              {currentLevel.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button 
              onClick={() => setShowHint(prev => !prev)}
              className="flex-1 sm:flex-none px-4 py-2 bg-secondary border border-border hover:bg-[#2a2730] text-xs font-bold uppercase tracking-wider transition duration-150"
            >
              {showHint ? "Hide Target" : "Show Target"}
            </button>
          </div>
        </section>

        {/* Target Hint Box */}
        <AnimatePresence>
          {showHint && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-primary/5 border border-primary/20 p-4 text-center text-sm font-semibold tracking-wide italic flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-primary" />
              Target: "{currentLevel.targetSentence}" ({currentLevel.targetScore} pts)
            </motion.div>
          )}
        </AnimatePresence>

        {/* DRAG / DROP ZONE AREA */}
        <section 
          ref={dropZoneRef}
          className="bg-card border-2 border-dashed border-border p-8 min-h-[220px] flex flex-col items-center justify-center relative transition-colors duration-150 hover:border-primary/40 group"
        >
          {/* Grid background markers */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_/_0.03,_transparent)] pointer-events-none" />
          
          <div className="absolute top-3 left-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground select-none">
            Drop Zone (Construct Sentence Here)
          </div>

          {dropZone.length === 0 ? (
            <div className="text-center p-8 flex flex-col items-center gap-2">
              <Plus className="w-8 h-8 text-muted-foreground/30 animate-pulse" />
              <p className="text-muted-foreground text-xs uppercase tracking-widest">
                Click or drag cards here — then reorder them!
              </p>
            </div>
          ) : (
            <Reorder.Group
              axis="x"
              values={dropZone}
              onReorder={setDropZone}
              className="flex flex-wrap items-center justify-center gap-3 w-full relative z-10 list-none p-0 m-0"
            >
              {dropZone.map((card) => (
                <Reorder.Item
                  key={card.id}
                  value={card}
                  whileDrag={{ scale: 1.08, rotate: -2, zIndex: 60, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
                  className={`bg-card border border-border w-32 h-24 flex flex-col justify-between shadow-lg select-none relative overflow-hidden ${getColorClass(card.type)}`}
                  style={{ cursor: 'grab' }}
                >
                  {/* Drag handle row */}
                  <div className="flex items-center justify-between px-3 pt-2">
                    <GripHorizontal className="w-3 h-3 text-muted-foreground/40" />
                    <button
                      onPointerDown={e => e.stopPropagation()}
                      onClick={() => handleCardClick(card, false)}
                      className="p-0.5 text-muted-foreground hover:text-destructive transition"
                      title="Remove card"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  {/* Points badge */}
                  <div className="flex items-center justify-between px-3">
                    <span className="text-[9px] font-black text-muted-foreground uppercase">{card.type}</span>
                    <span className="text-[10px] bg-primary/20 border border-primary/30 text-primary px-1.5 font-black">
                      +{card.points}
                    </span>
                  </div>
                  {/* Word */}
                  <div className="text-center font-bold text-sm tracking-wide text-foreground pb-2 px-2">
                    {card.text}
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          )}

          {/* Success overlay state */}
          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#111]/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-6 border border-emerald-500/30"
              >
                <div className="w-14 h-14 bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-wider text-emerald-500">
                  Sentence Formed!
                </h3>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                  Perfect Score: {score} / {currentLevel.targetScore} points!
                </p>

                <button
                  onClick={handleNextLevel}
                  className="mt-6 px-6 py-3 bg-emerald-500 text-black font-black uppercase tracking-wider text-xs flex items-center gap-2 hover:bg-emerald-600 active:scale-95 transition duration-150"
                >
                  Next Level
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* DECKS / HAND CARDS */}
        <section className="bg-card border border-border p-6">
          <div className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">
            Available Word Deck
          </div>

          <div className="flex flex-wrap justify-center gap-4 min-h-[120px] items-center">
            {deck.length === 0 ? (
              <div className="text-center text-xs text-muted-foreground uppercase tracking-wider">
                All words have been placed!
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-3">
                {deck.map((card) => (
                  <motion.div
                    key={card.id}
                    layoutId={`card-${card.id}`}
                    drag
                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(e, info) => handleDragEnd(e, info, card)}
                    onClick={() => handleCardClick(card, true)}
                    whileDrag={{ scale: 1.1, zIndex: 50 }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className={`bg-[#202025] border border-border p-4 w-32 h-20 flex flex-col justify-between cursor-grab active:cursor-grabbing shadow-md select-none relative group overflow-hidden ${getColorClass(card.type)}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[9px] font-black text-muted-foreground uppercase">{card.type}</span>
                      <span className="text-[10px] bg-primary/20 border border-primary/30 text-primary px-1.5 py-0.2 font-black">
                        +{card.points}
                      </span>
                    </div>
                    <div className="text-center font-bold text-sm tracking-wide text-slate-100 pb-1">
                      {card.text}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Cyber Brutalist Footer */}
      <footer className="w-full max-w-6xl mx-auto border-t border-border mt-12 py-4 flex items-center justify-between text-[10px] text-muted-foreground uppercase tracking-widest">
        <span>LexiCore Engine v4.3.0</span>
        <span>Bismillahir Rahmanir Rahim</span>
      </footer>
    </div>
  );
}
