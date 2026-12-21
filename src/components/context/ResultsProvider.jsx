import { useEffect, useReducer } from "react";
import { ResultsContext } from "./ResultsContext";

function resultsReducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, action.result];
    case "clear":
      return [];
    default:
      return state;
  }
}

function ResultsProvider({ children }) {
  const [results, dispatch] = useReducer(
    resultsReducer,
    [],
    () => JSON.parse(localStorage.getItem("results")) ?? [],
  );

  useEffect(() => {
    localStorage.setItem("results", JSON.stringify(results));
  }, [results]);

  return (
    <ResultsContext.Provider value={{ results, dispatch }}>
      {children}
    </ResultsContext.Provider>
  );
}

export default ResultsProvider;
