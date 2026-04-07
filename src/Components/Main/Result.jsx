import React, { useContext } from 'react'
import { Context } from '../../Context/Context'

const Result = () => {
  const { score, questions, resetQuiz, topic, difficulty } = useContext(Context)
  const total = questions.length
  const pct = Math.round((score / total) * 100)

  const getMessage = () => {
    if (pct >= 80) return 'Excellent! 🎉'
    if (pct >= 50) return 'Good Job! 👍'
    return 'Keep Practicing! 💪'
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col items-center gap-4 text-center">
      
      <h2 className="text-2xl font-bold text-black">
        Quiz Complete!
      </h2>

      <p className="text-sm text-gray capitalize">
        {topic} · {difficulty}
      </p>

      {/* Score Circle */}
      <div className="w-28 h-28 rounded-full border-4 border-[var(--orange)] flex items-center justify-center">
        <span className="text-2xl font-bold text-black">
          {score}
        </span>
        <span className="text-sm text-gray ml-1">
          /{total}
        </span>
      </div>

      {/* Percentage */}
      <p className="text-xl font-semibold text-orange">
        {pct}%
      </p>

      {/* Message */}
      <p className="text-gray">
        {getMessage()}
      </p>

      {/* Button */}
      <button
        className="mt-2 w-full bg-[var(--orange)] text-white py-3 rounded-xl font-medium  transition"
        onClick={resetQuiz}
      >
        Play Again
      </button>

    </div>
  )
}

export default Result