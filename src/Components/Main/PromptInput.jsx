import React, { useContext } from 'react'
import { Context } from '../../Context/Context'

const PromptInput = () => {
  const {
    topic,
    setTopic,
    difficulty,
    setDifficulty,
    questionCount,
    setQuestionCount,
    startQuiz
  } = useContext(Context)

  const difficulties = ['easy', 'medium', 'hard']
  const counts = [5, 10, 15, 20]

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-5">
      
      <h1 className="text-3xl font-bold text-black text-center">
        AI Quiz
      </h1>

      

      {/* Input */}
      <input
        className="w-full px-4 py-3 border border-gray-light rounded-xl focus:outline-none focus:border-orange transition"
        type="text"
        placeholder="Enter topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && startQuiz()}
      />

      {/* Difficulty Buttons */}
      <div className="flex flex-wrap gap-2 justify-center">
        {difficulties.map((d) => (
          <button
            key={d}
            className={`px-4 py-2 rounded-full border text-sm capitalize transition
              ${difficulty === d
                ? 'bg-[var(--orange)] text-white border-[var(--orange)]'
                : 'border-gray-light text-gray hover:border-[var(--orange)]'
              }`}
            onClick={() => setDifficulty(d)}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Question Count */}
      <div className="flex flex-wrap gap-2 justify-center">
        {counts.map((c) => (
          <button
            key={c}
            className={`px-4 py-2 rounded-full border text-sm transition
              ${questionCount === c
                ? 'bg-[var(--orange)] text-white border-[var(--orange)]'
                : 'border-gray-light text-gray hover:border-[var(--orange)]'
              }`}
            onClick={() => setQuestionCount(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Start Button */}
      <button
        className="w-full bg-[var(--orange)] text-white py-3 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed  transition"
        onClick={startQuiz}
        disabled={!topic.trim()}
      >
        Start Quiz
      </button>

    </div>
  )
}

export default PromptInput