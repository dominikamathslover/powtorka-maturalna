import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import ResultsProvider from "./components/context/ResultsProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ResultsProvider>
        <App />
      </ResultsProvider>
    </BrowserRouter>
  </StrictMode>,
);
