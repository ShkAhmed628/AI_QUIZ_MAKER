import { createContext, useState } from "react";
import { runChat } from "../Config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [showResult, setshowResults] = useState(false);
  const [loading, setloading] = useState(false);
  const [resultData, setresultData] = useState([]);

  const onSent = async (prompt, difficulty = "medium", amount = 5) => {
    setloading(true);
    setshowResults(true);
    setRecentPrompt(prompt);

    const response = await runChat(prompt, difficulty, amount);

    setresultData(response);
    setloading(false);
  };

  const contextValue = {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;