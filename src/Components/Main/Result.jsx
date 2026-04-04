import React, { useState } from "react";

const Result = ({ recentPrompt, resultData, loading }) => {

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [showScore, setShowScore] = useState(false);

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  if (!resultData || resultData.length === 0) {
    return <div className="text-white">No quiz generated</div>;
  }

  const q = resultData[index];

  const handleSelect = (choice) => {
    if (selected) return;
    setSelected(choice);
    setAnswers(prev => ({ ...prev, [index]: choice }));
  };

  const next = () => {
    if (index + 1 < resultData.length) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setShowScore(true);
    }
  };

  const score = resultData.reduce(
    (s, q, i) => (answers[i] === q.correct ? s + 1 : s),
    0
  );

  if (showScore) {
    return (
      <div className="text-white text-center">
        <h2 className="text-2xl mb-4">Quiz Result</h2>
        <p>{recentPrompt}</p>
        <p className="text-xl mt-4">{score} / {resultData.length}</p>
      </div>
    );
  }

  return (
    <div className="text-white w-[400px]">

      <p className="mb-4">
        Q{index + 1}: {q.question}
      </p>

      <div className="flex flex-col gap-3">
        {q.choices.map((c, i) => {
          let style = "bg-gray-700";

          if (selected) {
            if (c === q.correct) style = "bg-green-600";
            else if (c === selected) style = "bg-red-600";
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(c)}
              className={`p-3 rounded ${style}`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {selected && (
        <button
          onClick={next}
          className="mt-4 w-full py-2 bg-orange-500 rounded"
        >
          Next
        </button>
      )}

    </div>
  );
};

export default Result;