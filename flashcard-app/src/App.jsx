import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const SHEET_URL = "https://script.google.com/macros/s/AKfycbwcP-01dN_laTpjq_mzwvUy0X-36GcqMfCtiyPh5OYxQiip5Hf3D0xLwqltIgXRpEul/exec"

function App() {
  const [flashcards, setFlashCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswers] = useState(false);

  useEffect(() => {
    fetch(SHEET_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data.cards) throw new Error("No 'cards' field in response");
        const formatted = data.cards.map((row, index) => ({
          id: row.id || `card-${index + 1}`,
          front: row.front,
          back: row.back,
        }));
        setFlashCards(formatted);
      })
      .catch((err) => console.error("Error fetching flashcards:", err));
  }, []);

  const card = flashcards[current];

  const next = () => {
    setShowAnswers(false);
    setCurrent((prev) => (prev + 1) % flashcards.length);
  }

  const previous = () => {
    setShowAnswers(false);
    setCurrent((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  }

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-6"
         style={{ fontFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif" }}>

      <div className="w-full max-w-xl">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-amber-600/70 text-xs tracking-[0.3em] uppercase mb-2">Study Session</p>
          <h1 className="text-stone-800 text-4xl font-normal tracking-tight">Flashcards</h1>
          <div className="mt-3 mx-auto w-16 h-px bg-amber-400/60" />
        </div>

        {card ? (
          <>
            {/* Progress label */}
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-stone-400 text-xs tracking-widest uppercase">
                Card {current + 1} of {flashcards.length}
              </span>
              <span className={`text-xs tracking-widest uppercase px-2.5 py-1 rounded-full border transition-all duration-300 ${
                showAnswer
                  ? 'text-amber-700 border-amber-400 bg-amber-100'
                  : 'text-stone-400 border-stone-300 bg-transparent'
              }`}>
                {showAnswer ? 'Answer' : 'Question'}
              </span>
            </div>

            {/* Flashcard */}
            <div onClick={() => setShowAnswers((prev) => !prev)} className="cursor-pointer">
              <div className={`
                relative rounded-2xl border p-10 min-h-64 flex flex-col items-center justify-center text-center
                transition-all duration-300 select-none
                ${showAnswer
                  ? 'bg-white border-amber-300 shadow-[0_4px_32px_-4px_rgba(180,120,30,0.15)]'
                  : 'bg-white border-stone-200 shadow-sm hover:border-stone-300 hover:shadow-md'
                }
              `}>
                <span className="absolute top-4 left-4 text-amber-300/70 text-lg select-none">❧</span>
                <span className="absolute bottom-4 right-4 text-amber-300/70 text-lg select-none rotate-180">❧</span>

                <p className={`text-xl leading-relaxed font-normal transition-colors duration-300 ${
                  showAnswer ? 'text-amber-900' : 'text-stone-700'
                }`}>
                  {showAnswer ? card.back : card.front}
                </p>

                <p className="mt-6 text-stone-400 text-xs tracking-widest uppercase">
                  {showAnswer ? '· tap to hide ·' : '· tap to reveal ·'}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4 h-px bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-300 rounded-full"
                style={{ width: `${((current + 1) / flashcards.length) * 100}%` }}
              />
            </div>

            {/* Navigation */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={previous}
                className="flex-1 py-3.5 rounded-xl border border-stone-300 text-stone-500
                           hover:border-stone-400 hover:text-stone-700 hover:bg-stone-50
                           active:scale-[0.98] transition-all duration-200 text-sm tracking-widest uppercase"
              >
                ← Prev
              </button>
              <button
                onClick={next}
                className="flex-1 py-3.5 rounded-xl border border-amber-400 text-amber-800
                           bg-amber-100 hover:bg-amber-200 hover:border-amber-500
                           active:scale-[0.98] transition-all duration-200 text-sm tracking-widest uppercase"
              >
                Next →
              </button>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-stone-200 bg-white p-16 text-center shadow-sm">
            <div className="text-amber-400 text-3xl mb-4">◌</div>
            <p className="text-stone-400 text-sm tracking-widest uppercase">Loading cards…</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App