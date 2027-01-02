import { useContext, useState } from "react";
import data from "../../assets/zadania-zamkniete.json";
import Result from "../quiz/Result";
import "katex/dist/katex.min.css";
import Dzialy from "../Dzialy";
import { ResultsContext } from "../context/ResultsContext";
import { useSearchParams } from "react-router";
import Task from "../quiz/Task";
import shuffleFisherYates from "../../utils/shuffleFisherYates";

export default function Quiz() {
  const [tasks, setTasks] = useState([]);
  const [testDzial, setTestDzial] = useState(null);
  const [selected, setSelected] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const { results, dispatch } = useContext(ResultsContext);

  const bledneId = [...new Set(results.flatMap((r) => r.bledne ?? []))];

  const [searchParams] = useSearchParams();
  const dzial = searchParams.get("dzial");

  function createTest(zadania, dzialTestu = null) {
    const shuffled = shuffleFisherYates(zadania);
    setTasks(shuffled.slice(0, 5));
    setTestDzial(dzialTestu);
    setSelected({});
    setIsFinished(false);
  }

  function pickRandomTask() {
    createTest(
      dzial
        ? data.filter((zadanie) =>
            zadanie.dzialy.includes(dzial.toLocaleLowerCase()),
          )
        : data,
      dzial ? dzial.toLowerCase() : null,
    );
  }

  function pickWrongTasks() {
    createTest(data.filter((t) => bledneId.includes(t.id)));
  }

  function isCorrect(item) {
    const key = item.id;

    if (item.odpowiedzi) {
      return selected[key] === item.poprawna;
    }
    if (item.stwierdzenia) {
      return item.stwierdzenia.every(
        (s, si) => selected[`${key}-${si}`] === s.poprawna,
      );
    }
    return false;
  }

  const score = tasks.filter(isCorrect).length;

  function saveResults() {
    dispatch({
      type: "add",
      result: {
        id: crypto.randomUUID(),
        dzial: testDzial,
        score: score,
        total: tasks.length,
        data: new Date().toISOString(),
        zadania: tasks.map((t) => t.id),
        bledne: tasks.filter((t) => !isCorrect(t)).map((t) => t.id),
      },
    });
    setIsFinished(true);
  }

  return (
    <main>
      <Dzialy
        className="dzial-zadania"
        ukryj={["dowody algebraiczne", "dowody geometryczne"]}
      />

      {!isFinished && (
        <>
          <h1 className="home-title">Wybierz zadania zamknięte</h1>
          {/* <p>
            Zacznij swoje szybkie powtórki maturalne. Wybierz 5 losowych zadań i
            zaznacz odpowiedzi. Kiedy będziesz gotowy zatwierdź quiz, żeby
            sprawdzić poprawność swoich odpowiedzi.{" "}
          </p>
          <p>
            Jeśli chcesz powtórzyć konkretny temat zawęż wybór zadań klikając
            wybrany przez siebie dział.{" "}
          </p> */}
        </>
      )}
      <button onClick={pickRandomTask} type="button" className="btn btn-test">
        Poziom podstawowy
      </button>
      <button onClick={pickRandomTask} type="button" className="btn btn-test">
        Poziom rozszerzony
      </button>

      <button
        onClick={pickWrongTasks}
        type="button"
        className="btn btn-test"
        disabled={bledneId.length === 0}
      >
        Powtórz błędne zadania
      </button>

      {dzial && (
        <>
          <h3>
            {dzial.toUpperCase()[0]}
            {dzial.slice(1)}
          </h3>
        </>
      )}
      {isFinished && (
        <Result score={score} tasks={tasks} isCorrect={isCorrect} />
      )}
      {!isFinished && (
        <section className="questions">
          {tasks.map((item, index) => (
            <Task
              num={index + 1}
              key={item.id}
              item={item}
              selected={selected}
              onSelect={(key, value) =>
                setSelected((prev) => ({ ...prev, [key]: value }))
              }
            />
          ))}
        </section>
      )}

      {tasks.length > 0 && !isFinished && (
        <button type="button" className="btn" onClick={saveResults}>
          Sprawdź wynik
        </button>
      )}
    </main>
  );
}
