import React, { useContext } from 'react'
import PromptInput from './PromptInput'
import Result from './Result'
import { Context } from '../../Context/Context'


const Main = () => {
  const { timeLeft } = useContext(Context)
  const { phase } = useContext(Context)

  return (
    <div className="min-h-screen font-syne bg-app-gradient flex items-center justify-center">
      {phase === 'setup' && <PromptInput />}
      {phase === 'loading' && <Loading />}
      {phase === 'quiz' && <QuizScreen />}
      {phase === 'result' && <Result />}
    </div>
  )
}

/* ── LOADING SCREEN ── */
const Loading = () => (
  <div className="bg-white shadow-lg rounded-2xl p-8 flex flex-col items-center gap-6">
    <h2 className="text-2xl font-semibold text-black">Generating Quiz...</h2>

    <div className="w-10 h-10 border-4 border-gray-light border-t-[var(--orange)] rounded-full animate-spin" />

    <p className="text-sm text-gray-light">
      AI is crafting your questions
    </p>
  </div>
)

/* ── QUIZ SCREEN ── */
const QuizScreen = () => {
const {
  questions,
  currentIndex,
  selectedAnswer,
  feedback,
  correctAnswer,
  score,
  handleAnswer,
  nextQuestion,
  timeLeft   
} = useContext(Context)

  if (!questions.length) return null
  const q = questions[currentIndex]
  const total = questions.length

  const getOptionClass = (option) => {
    if (!selectedAnswer)
      return 'w-full text-left px-4 py-3 rounded-xl border border-gray-light hover:border-orange transition'

    if (option === correctAnswer)
      return 'w-full text-left px-4 py-3 rounded-xl border bg-green-100 border-green-500'

    if (option === selectedAnswer && feedback === 'wrong')
      return 'w-full text-left px-4 py-3 rounded-xl border bg-red-100 border-red-500'

    return 'w-full text-left px-4 py-3 rounded-xl border opacity-50'
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl">

      {/* Header */}
      <div className="flex justify-between text-sm mb-3 text-gray">
        <span>Question {currentIndex + 1} / {total}</span>
           
          <p className="text-md text-gray mb-3 rounded-full  w-10 h-10 flex justify-center items-center bg-[var(--orange)] text-white ">
            {timeLeft}
         </p>
 
        <span className="font-medium">Score: {score}</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-light rounded-full mb-4">
        <div
          className="h-2 bg-orange rounded-full transition-all"
          style={{ width: `${(currentIndex / total) * 100}%` }}
        />
      </div>


      {/* Question */}
      

      {/* TIMER BAR */}
      <div className="w-full h-2 bg-gray-light rounded-full mb-2">
        <div
          className="h-2 bg-orange rounded-full transition-all"
          style={{ width: `${(timeLeft / 10) * 100}%` }}
        />
      </div>


       <div>
         <p className="text-lg font-medium text-black mb-4">
        {q.question}
         </p>
         </div>
      



      {/* Options */}
      <div className="grid gap-3">
        {q.options.map((option, i) => (
          <button
            key={i}
            className={getOptionClass(option)}
            onClick={() => handleAnswer(option)}
          >
            <span className="font-semibold mr-2">
              {String.fromCharCode(65 + i)}.
            </span>
            {option}
          </button>
        ))}
      </div>

      {/* Feedback */}
      {feedback && (
        <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${feedback === 'correct'
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
          }`}>
          {feedback === 'correct'
            ? '✓ Correct!'
            : `✗ Wrong! The answer is: ${correctAnswer}`}
        </div>
      )}

      {/* Next Button */}
      {selectedAnswer && (
        <button
          className="mt-5 w-full bg-[var(--orange)] text-white py-2 rounded-xl hover:opacity-90 transition"
          onClick={nextQuestion}
        >
          {currentIndex + 1 >= total ? 'See Results' : 'Next →'}
        </button>
      )}
    </div>
  )
}

export default Main