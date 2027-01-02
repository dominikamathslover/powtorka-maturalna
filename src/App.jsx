import "./App.css";
import { Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";
import Home from "./components/pages/Home";
import Quiz from "./components/pages/Quiz";
import OpenTask from "./components/pages/OpenTask";
import Login from "./components/pages/Login";
import Stats from "./components/pages/Stats";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/test" element={<Quiz />} />
          <Route path="/zadania-otwarte" element={<OpenTask />} />
          <Route path="/statystyki" element={<Stats />} />
          {/* <Route path="/logowanie" element={<Login />} /> */}
        </Route>
      </Routes>
    </>
  );
}

export default App;
