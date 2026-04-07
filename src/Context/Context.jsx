import { createContext, useState, useEffect } from "react";
import { runChat } from "../Config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [questionCount, setQuestionCount] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState("setup");
  const [feedback, setFeedback] = useState(null);
  const [correctAnswer, setCorrectAnswer] = useState(null);

  /*  TIMER STATE */
  const [timeLeft, setTimeLeft] = useState(10);

  /* ── START QUIZ ── */
  const startQuiz = async () => {
    if (!topic.trim()) return;

    setPhase("loading");
    setScore(0);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setCorrectAnswer(null);
    setTimeLeft(10); // reset timer

    const prompt = `Generate exactly ${questionCount} multiple choice quiz questions about "${topic}" at ${difficulty} difficulty.
Return ONLY valid JSON (no markdown, no explanation) in this exact format:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answer": "Option A"
  }
]
Make sure "answer" is exactly one of the strings in "options".`;

    try {
      const response = await runChat(prompt);
      const clean = response.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      setQuestions(parsed);
      setPhase("quiz");
    } catch (e) {
      console.error("Failed to parse quiz:", e);
      setPhase("setup");
      alert("Failed to generate quiz. Please try again.");
    }
  };

  /* ── HANDLE ANSWER ── */
  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);
    const correct = questions[currentIndex].answer;
    setCorrectAnswer(correct);

    if (option === correct) {
      setFeedback("correct");
      setScore((s) => s + 1);
    } else {
      setFeedback("wrong");
    }
  };

  /* ── NEXT QUESTION ── */
  const nextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      setPhase("result");
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setFeedback(null);
      setCorrectAnswer(null);
      setTimeLeft(10); // reset timer
    }
  };

  /* ── TIMER LOGIC ── */
  useEffect(() => {
    if (phase !== "quiz") return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          // auto next if unanswered
          if (selectedAnswer === null) {
            nextQuestion();
          }

          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, phase, selectedAnswer]);

  /* ── RESET QUIZ ── */
  const resetQuiz = () => {
    setPhase("setup");
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setFeedback(null);
    setCorrectAnswer(null);
    setTopic("");
    setTimeLeft(10);
  };

  const contextValue = {
    topic, setTopic,
    difficulty, setDifficulty,
    questionCount, setQuestionCount,
    questions, currentIndex,
    selectedAnswer, feedback, correctAnswer,
    score, phase,
    timeLeft,
    startQuiz, handleAnswer, nextQuestion, resetQuiz,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;