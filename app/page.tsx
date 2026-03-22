"use client";

import { useState } from "react";

type PersonalityKey = "bold" | "sweet" | "social" | "indulgent";

const personalities: Record<PersonalityKey, { name: string; drink: string; tagline: string; emoji: string }> = {
  bold: {
    name: "Bold Adventurer",
    drink: "Double Espresso",
    tagline: "You live for intensity — no half measures, no lukewarm moments.",
    emoji: "⚡",
  },
  sweet: {
    name: "Sweet Enthusiast",
    drink: "Caramel Latte",
    tagline: "Life's too short for bitter. You find joy in every sip.",
    emoji: "🍯",
  },
  social: {
    name: "Social Butterfly",
    drink: "Cappuccino",
    tagline: "Coffee is better with company. You make every cup an occasion.",
    emoji: "🦋",
  },
  indulgent: {
    name: "Indulgent Treat",
    drink: "Mocha with Whip",
    tagline: "Coffee is dessert. You believe the best things in life are worth savoring.",
    emoji: "✨",
  },
};

const questions: { text: string; options: { label: string; personality: PersonalityKey }[] }[] = [
  {
    text: "Which Hogwarts house speaks to your soul?",
    options: [
      { label: "Gryffindor — brave, bold, never backs down", personality: "bold" },
      { label: "Hufflepuff — loyal, warm, everyone's favorite", personality: "social" },
      { label: "Ravenclaw — clever, curious, loves a good puzzle", personality: "bold" },
      { label: "Slytherin — ambitious, discerning, excellent taste", personality: "indulgent" },
    ],
  },
  {
    text: "Your ideal Netflix binge is...",
    options: [
      { label: "Action/thriller — edge of your seat stuff", personality: "bold" },
      { label: "Reality TV — the drama, the friendships, the chaos", personality: "social" },
      { label: "Comfort rewatch — a cozy classic you know by heart", personality: "sweet" },
      { label: "Prestige drama — slow burn, complex characters", personality: "indulgent" },
    ],
  },
  {
    text: "It's Friday night. You're most likely...",
    options: [
      { label: "At a party, making new friends", personality: "social" },
      { label: "Movie night in with snacks and blankets", personality: "sweet" },
      { label: "Long dinner with great wine and great conversation", personality: "indulgent" },
      { label: "Doing something spontaneous — plans are overrated", personality: "bold" },
    ],
  },
  {
    text: "What's your role in your friend group?",
    options: [
      { label: "The one with wild ideas everyone actually does", personality: "bold" },
      { label: "The one who brings everyone together", personality: "social" },
      { label: "The one who always has snacks and remembers birthdays", personality: "sweet" },
      { label: "The one with the best taste in everything", personality: "indulgent" },
    ],
  },
  {
    text: "Dream vacation, no budget limits:",
    options: [
      { label: "Backpacking through remote mountains", personality: "bold" },
      { label: "Group trip with your favorite people", personality: "social" },
      { label: "Five-star resort, spa, room service all day", personality: "indulgent" },
      { label: "Cozy cabin in the woods with books and hot drinks", personality: "sweet" },
    ],
  },
];

type Screen = "intro" | "quiz" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(PersonalityKey | null)[]>(Array(5).fill(null));
  const [selectedOption, setSelectedOption] = useState<PersonalityKey | null>(null);

  function handleOptionSelect(personality: PersonalityKey) {
    setSelectedOption(personality);
  }

  function handleNext() {
    if (selectedOption === null) return;
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedOption;
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("results");
    }
  }

  function calculateResults(): { key: PersonalityKey; count: number; pct: number }[] {
    const counts: Record<PersonalityKey, number> = { bold: 0, sweet: 0, social: 0, indulgent: 0 };
    for (const a of answers) {
      if (a) counts[a]++;
    }
    const total = answers.filter(Boolean).length || 1;
    return (Object.keys(counts) as PersonalityKey[])
      .map((key) => ({ key, count: counts[key], pct: Math.round((counts[key] / total) * 100) }))
      .sort((a, b) => b.count - a.count);
  }

  function restart() {
    setScreen("intro");
    setCurrentQuestion(0);
    setAnswers(Array(5).fill(null));
    setSelectedOption(null);
  }

  if (screen === "intro") {
    return (
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div
          className="w-full max-w-md rounded-2xl shadow-lg border border-amber-200 p-8 text-center"
          style={{ background: "var(--card)" }}
        >
          <div className="text-5xl mb-4">☕</div>
          <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--accent)" }}>
            Basecamp Coffee
          </p>
          <h1
            className="text-3xl font-bold mb-4 leading-tight"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            What's Your Coffee Personality?
          </h1>
          <p className="mb-8 leading-relaxed" style={{ color: "var(--accent-dark)" }}>
            5 quick questions. Discover your coffee identity — and the perfect drink waiting for you at your local Basecamp.
          </p>
          <button
            onClick={() => setScreen("quiz")}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-opacity hover:opacity-90 active:opacity-80"
            style={{ background: "var(--accent-dark)" }}
          >
            Find My Personality →
          </button>
        </div>
      </div>
    );
  }

  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const isLast = currentQuestion === questions.length - 1;

    return (
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div
          className="w-full max-w-md rounded-2xl shadow-lg border border-amber-200 p-8"
          style={{ background: "var(--card)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--accent)" }}>
              ☕ Basecamp Coffee
            </span>
            <span className="text-xs" style={{ color: "var(--accent-dark)" }}>
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full mb-6 overflow-hidden" style={{ background: "#EDD9B5" }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%`, background: "var(--accent)" }}
            />
          </div>

          <h2
            className="text-xl font-bold mb-6 leading-snug"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            {q.text}
          </h2>

          <div className="flex flex-col gap-3 mb-8">
            {q.options.map((opt, i) => {
              const isSelected = selectedOption === opt.personality && answers[currentQuestion] === null
                ? true
                : selectedOption === opt.personality;
              return (
                <button
                  key={i}
                  onClick={() => handleOptionSelect(opt.personality)}
                  className="text-left px-4 py-3 rounded-xl border-2 transition-all text-sm leading-snug"
                  style={{
                    borderColor: isSelected ? "var(--accent)" : "#E8D5B7",
                    background: isSelected ? "#FFF3E0" : "transparent",
                    color: "var(--foreground)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleNext}
            disabled={selectedOption === null}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white transition-opacity disabled:opacity-40"
            style={{ background: "var(--accent-dark)" }}
          >
            {isLast ? "See My Results ☕" : "Next →"}
          </button>
        </div>
      </div>
    );
  }

  // Results screen
  const results = calculateResults();
  const top = results[0];
  const topPersonality = personalities[top.key];

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div
        className="w-full max-w-md rounded-2xl shadow-lg border border-amber-200 p-8"
        style={{ background: "var(--card)" }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase mb-2 text-center" style={{ color: "var(--accent)" }}>
          ☕ Your Coffee Personality
        </p>

        {/* Primary result */}
        <div className="text-center mb-6 p-5 rounded-xl" style={{ background: "#FFF3E0", border: "2px solid var(--accent)" }}>
          <div className="text-4xl mb-2">{topPersonality.emoji}</div>
          <h2
            className="text-2xl font-bold mb-1"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            {topPersonality.name}
          </h2>
          <p className="text-sm font-semibold mb-2" style={{ color: "var(--accent-dark)" }}>
            Your drink: {topPersonality.drink}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            {topPersonality.tagline}
          </p>
        </div>

        {/* All results breakdown */}
        <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--accent-dark)" }}>
          Your full blend:
        </h3>
        <div className="flex flex-col gap-3 mb-8">
          {results.map(({ key, pct }, i) => {
            const p = personalities[key];
            return (
              <div key={key}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                    {p.emoji} {p.name}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: i === 0 ? "var(--accent-dark)" : "var(--accent)" }}>
                    {pct}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "#EDD9B5" }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pct}%`,
                      background: i === 0 ? "var(--accent-dark)" : "var(--accent)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={restart}
          className="w-full py-3 px-6 rounded-xl font-semibold transition-opacity hover:opacity-90"
          style={{ background: "#EDD9B5", color: "var(--foreground)" }}
        >
          Retake Quiz
        </button>
      </div>
    </div>
  );
}
