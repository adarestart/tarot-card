"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { TarotCard } from "@/components/TarotCard";
import { drawCards, TarotCardData } from "@/lib/tarot-data";
import { Leaf, Sparkles, MoveLeft, RefreshCw, Layers } from "lucide-react";
import clsx from "clsx";

type Stage = "home" | "question" | "selection" | "reading";
type ReadingMode = 1 | 3;

export default function Home() {
  const [stage, setStage] = useState<Stage>("home");
  const [mode, setMode] = useState<ReadingMode>(1);
  const [question, setQuestion] = useState("");
  const [selectedCards, setSelectedCards] = useState<{ card: TarotCardData; isReversed: boolean }[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // For card selection animation
  // We'll simulate a deck of 20 cards for user to pick from visually
  const [deck, setDeck] = useState(Array.from({ length: 22 }, (_, i) => i));
  const [drawnIndices, setDrawnIndices] = useState<number[]>([]);

  const handleStart = (selectedMode: ReadingMode) => {
    setMode(selectedMode);
    setStage("question");
  };

  const submitQuestion = () => {
    if (!question.trim()) return;
    setStage("selection");
    setDrawnIndices([]);
    setSelectedCards([]);
  };

  const handleCardDraw = (deckIndex: number) => {
    if (drawnIndices.includes(deckIndex)) return;
    if (drawnIndices.length >= mode) return;

    const newDrawn = [...drawnIndices, deckIndex];
    setDrawnIndices(newDrawn);

    // "Draft" a specific card logic would go here. 
    // Since we don't map visual deck to specific cards 1:1 in UI, 
    // we just draw a random true card from our data when they click.
    const newCard = drawCards(1)[0];
    setSelectedCards((prev) => [...prev, newCard]);

    if (newDrawn.length === mode) {
      setTimeout(() => {
        setStage("reading");
        // Auto reveal after delay or wait for user? Let's wait for user interaction to reveal or auto reveal.
        setTimeout(() => setIsRevealed(true), 500);
        fetchInterpretation([...selectedCards, newCard]);
      }, 800);
    }
  };

  const fetchInterpretation = async (cards: { card: TarotCardData; isReversed: boolean }[]) => {
    setIsLoading(true);
    try {
      const positions = mode === 3 ? ["Past", "Present", "Future"] : ["Insight"];
      const cardsWithPos = cards.map((c, i) => ({ ...c.card, isReversed: c.isReversed, position: positions[i] }));

      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, cards: cardsWithPos }),
      });
      const data = await res.json();
      setInterpretation(data.interpretation);
    } catch (e) {
      console.error(e);
      setInterpretation("The spirits are quiet... (Error fetching interpretation. Check API Key.)");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setStage("home");
    setQuestion("");
    setSelectedCards([]);
    setIsRevealed(false);
    setInterpretation(null);
    setDrawnIndices([]);
  };

  return (
    <main className="min-h-screen bg-cream-100 flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-50">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-sage-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-sage-300/20 rounded-full blur-3xl" />
      </div>

      <AnimatePresence mode="wait">

        {/* STAGE: HOME */}
        {stage === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center text-center space-y-8 z-10 max-w-md w-full"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center p-3 bg-sage-200 rounded-full mb-4">
                <Leaf className="text-sage-700 w-8 h-8" />
              </div>
              <h1 className="text-5xl md:text-6xl text-earth-800">Herbal Healing Tarot</h1>
              <p className="text-earth-500 text-lg font-serif italic">
                "Let the wisdom of nature guide your path to healing and clarity."
              </p>
            </div>

            <div className="w-full bg-cream-50 p-8 rounded-3xl shadow-lg border border-white/50 space-y-6">
              <h2 className="text-sm font-bold tracking-widest text-sage-600 uppercase">Select Spread</h2>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleStart(1)}
                  className="flex flex-col items-center p-6 rounded-2xl border-2 border-sage-100 hover:border-sage-400 bg-white hover:bg-sage-50 transition-all group"
                >
                  <Layers className="w-8 h-8 text-sage-400 group-hover:text-sage-600 mb-3" />
                  <span className="font-bold text-earth-800">1 Card</span>
                  <span className="text-xs text-sage-500 mt-1">Daily Insight</span>
                </button>
                <button
                  onClick={() => handleStart(3)}
                  className="flex flex-col items-center p-6 rounded-2xl border-2 border-sage-100 hover:border-sage-400 bg-white hover:bg-sage-50 transition-all group"
                >
                  <div className="flex -space-x-2 mb-3">
                    <Layers className="w-8 h-8 text-sage-400 group-hover:text-sage-600" />
                  </div>
                  <span className="font-bold text-earth-800">3 Cards</span>
                  <span className="text-xs text-sage-500 mt-1">Past/Present/Future</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE: QUESTION */}
        {stage === "question" && (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="z-10 w-full max-w-md"
          >
            <div className="bg-cream-50 p-8 rounded-3xl shadow-xl space-y-6 relative">
              <button onClick={() => setStage("home")} className="absolute top-6 left-6 text-sage-400 hover:text-sage-600">
                <MoveLeft />
              </button>

              <div className="text-center pt-8">
                <h2 className="font-serif text-3xl text-earth-800 mb-2">Your Intention</h2>
                <p className="text-sage-600 text-sm">Focus deeply on a specific question or open your heart for general guidance.</p>
              </div>

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. How can I cultivate more balance in my life?"
                className="w-full h-32 p-4 rounded-xl bg-white border border-sage-200 text-earth-800 placeholder:text-sage-300 focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none font-serif text-lg text-center"
              />

              <Button onClick={submitQuestion} className="w-full" disabled={!question.trim()}>
                Begin Healing Journey
              </Button>
            </div>
          </motion.div>
        )}

        {/* STAGE: SELECTION (DECK FAN) */}
        {stage === "selection" && (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-full w-full max-w-4xl z-10"
          >
            <h2 className="text-2xl font-serif text-earth-800 mb-8 text-center">
              Draw {mode - drawnIndices.length} more {mode - drawnIndices.length === 1 ? 'card' : 'cards'}
              <span className="block text-sm font-sans text-sage-500 mt-2">Trust your intuition</span>
            </h2>

            {/* Fanned Deck Container */}
            <div className="relative h-[300px] w-full flex justify-center items-center perspective-1000 overflow-visible">
              <div className="flex items-center justify-center -space-x-12 hover:-space-x-8 transition-all duration-300">
                {deck.map((_, i) => {
                  const isDrawn = drawnIndices.includes(i);
                  // simple staggered rotation for fan effect
                  // centers around index 10
                  const rotation = (i - 10) * 3;
                  const yOffset = Math.abs(i - 10) * 2;

                  return (
                    <motion.div
                      key={i}
                      className={clsx(
                        "w-[100px] h-[160px] md:w-[140px] md:h-[220px] bg-sage-800 rounded-xl border-2 border-sage-600 shadow-lg cursor-pointer transition-all relative transform-gpu hover:-translate-y-6 hover:z-50",
                        isDrawn ? "opacity-0 pointer-events-none" : "hover:border-gold"
                      )}
                      style={{
                        rotate: rotation,
                        y: yOffset,
                        zIndex: i
                      }}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleCardDraw(i)}
                    >
                      <div className="w-full h-full bg-[linear-gradient(45deg,_#31533d_25%,_#284332_25%,_#284332_50%,_#31533d_50%,_#31533d_75%,_#284332_75%,_#284332_100%)] bg-[length:10px_10px] opacity-30" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Leaf className="text-sage-400 w-6 h-6 opacity-50" />
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* STAGE: READING (REVEAL + INTERPRETATION) */}
        {stage === "reading" && (
          <motion.div
            key="reading"
            className="w-full max-w-4xl flex flex-col items-center pb-20 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Cards Display */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 mt-8">
              {selectedCards.map((c, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="mb-4 text-xs font-bold tracking-widest text-sage-500 uppercase">
                    {mode === 3 ? (i === 0 ? "Past" : i === 1 ? "Present" : "Future") : "Insight"}
                  </span>
                  <TarotCard
                    data={c.card}
                    isReversed={c.isReversed}
                    isRevealed={isRevealed}
                    index={i}
                  />
                </div>
              ))}
            </div>

            {/* Interpretation Text */}
            <div className="max-w-2xl w-full bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-sage-100 min-h-[200px]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl text-earth-800">Botanical Whispers</h3>
                <div className="flex space-x-2">
                  {isLoading && <RefreshCw className="animate-spin text-sage-400" />}
                </div>
              </div>

              {/* AI Text Content */}
              {isLoading ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 bg-sage-100 rounded w-3/4"></div>
                  <div className="h-4 bg-sage-100 rounded w-full"></div>
                  <div className="h-4 bg-sage-100 rounded w-5/6"></div>
                </div>
              ) : interpretation ? (
                <div
                  className="prose prose-sage prose-p:text-earth-500 prose-headings:font-serif prose-headings:text-earth-800"
                  dangerouslySetInnerHTML={{ __html: interpretation.replace(/\n/g, "<br/>") }} // Simple render
                />
              ) : (
                <p className="text-sage-400 italic">Listening to the cards...</p>
              )}
            </div>

            <Button variant="ghost" className="mt-8" onClick={reset}>
              Start New Reading
            </Button>
          </motion.div>
        )}

      </AnimatePresence>
    </main>
  );
}
