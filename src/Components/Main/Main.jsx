import React, { useContext, useState } from 'react'
import Result from './Result'
import { Context } from '../../Context/Context'

const Main = () => {

  const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context)

  const [difficulty, setDifficulty] = useState("medium")
  const [amount, setAmount] = useState(10)

  return (
    <div className='w-full flex justify-center items-center h-[100vh] text-white'>

      {!showResult ? (
        <div className='bg-white/5 p-8 rounded-2xl w-[400px]'>

          <h1 className='text-2xl text-center mb-6'>AI Quiz</h1>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter topic"
            className='w-full p-3 rounded bg-gray-800 mb-4'
          />

          <div className='flex gap-2 mb-4'>
            {["easy","medium","hard"].map(d => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`flex-1 py-2 rounded ${difficulty === d ? "bg-orange-500" : "bg-gray-700"}`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className='flex gap-2 mb-4'>
            {[5,10,15,20].map(n => (
              <button
                key={n}
                onClick={() => setAmount(n)}
                className={`flex-1 py-2 rounded ${amount === n ? "bg-orange-500" : "bg-gray-700"}`}
              >
                {n}
              </button>
            ))}
          </div>

          <button
            onClick={() => onSent(input, difficulty, amount)}
            className='w-full py-3 bg-orange-500 rounded'
          >
            Start Quiz
          </button>

        </div>
      ) : (
        <Result
          recentPrompt={recentPrompt}
          resultData={resultData}
          loading={loading}
        />
      )}

    </div>
  )
}

export default Main