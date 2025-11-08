import React, { useState } from "react";

const scenarios = [
  {
    id: 1,
    question: "You receive your first paycheck. What do you do first?",
    options: [
      { text: "Spend it all on clothes", impact: -2 },
      { text: "Save part and budget expenses", impact: 3 },
      { text: "Give it all to a friend", impact: -1 },
    ],
  },
  {
    id: 2,
    question: "Your friend asks for help studying for an exam.",
    options: [
      { text: "Ignore and play games", impact: -2 },
      { text: "Help them and revise together", impact: 3 },
      { text: "Share notes only", impact: 1 },
    ],
  },
  {
    id: 3,
    question: "You feel stressed before a presentation.",
    options: [
      { text: "Practice mindfulness and breathing", impact: 3 },
      { text: "Avoid the presentation", impact: -3 },
      { text: "Complain without acting", impact: -1 },
    ],
  },
];

export default function LifeQuestGame() {
  const [score, setScore] = useState(0);
  const [index, setIndex] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const handleChoice = (impact) => {
    const newScore = score + impact;
    setScore(newScore);
    if (index + 1 < scenarios.length) setIndex(index + 1);
    else setGameOver(true);
  };

  const restart = () => {
    setScore(0);
    setIndex(0);
    setGameOver(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-green-200 text-gray-800 p-6">
      <h1 className="text-4xl font-bold mb-6">🌱 LifeQuest: Real-Life Skills Game</h1>

      {!gameOver ? (
        <div className="bg-white shadow-lg rounded-2xl p-6 max-w-lg text-center">
          <p className="text-xl font-semibold mb-4">{scenarios[index].question}</p>
          <div className="flex flex-col gap-3">
            {scenarios[index].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleChoice(opt.impact)}
                className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
              >
                {opt.text}
              </button>
            ))}
          </div>
          <p className="mt-4 text-gray-600">Score: {score}</p>
        </div>
      ) : (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">🎉 Game Over!</h2>
          <p className="text-xl mb-6">
            Your Life Skill Score: <span className="font-bold">{score}</span>
          </p>
          <button
            onClick={restart}
            className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}