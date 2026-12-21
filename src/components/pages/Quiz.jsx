import { useContext, useState } from "react";
import data from "../../assets/zadania-zamkniete.json";
import Latex from "react-latex-next";
import "katex/dist/katex.min.css";
import Dzialy from "../Dzialy";
import { ResultsContext } from "../context/ResultsContext";

export default function Quiz() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const { results, dispatch } = useContext(ResultsContext);

  function pickRandomTask() {
    const shuffled = [...data].sort(() => Math.random() - 0.5);
    setTasks(shuffled.slice(0, 5));
    setSelected({});
    setIsFinished(false);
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
    dispatch({ type: "add", result: { score: score, total: tasks.length } });
    setIsFinished(true);
  }

  return (
    <main>
      <Dzialy className="dzial-zadania-otwarte" />

      {!isFinished && (
        <>
          <p>
            Zacznij swoje szybkie powtórki maturalne. Wybierz 5 losowych zadań i
            zaznacz odpowiedzi. Kiedy będziesz gotowy zatwierdź quiz, żeby
            sprawdzić poprawność swoich odpowiedzi.{" "}
          </p>
          <p>
            Jeśli chcesz powtórzyć konkretny temat zawęż wybór zadań klikając
            wybrany przez siebie dział.{" "}
          </p>
        </>
      )}
      <button onClick={pickRandomTask} type="button" className="btn btn-test">
        Wybierz zadania
      </button>
      {isFinished && (
        <>
          <h2>
            Twój wynik: {score}/{tasks.length}
          </h2>
          {tasks
            .filter((item) => !isCorrect(item))
            .map((item, index) => (
              <div key={item.id ?? index}>
                <Latex>{item.tresc}</Latex>

                {item.stwierdzenia ? (
                  item.stwierdzenia.map((stwierdzenie, i) => (
                    <div key={i}>
                      <p>
                        {i + 1}. <Latex>{stwierdzenie.tresc}</Latex>
                      </p>
                      <p>Poprawna odpowiedź: {stwierdzenie.poprawna}</p>
                    </div>
                  ))
                ) : (
                  <>
                    <p>Poprawna odpowiedź: {item.poprawna}</p>
                    <Latex>
                      {
                        item.odpowiedzi.find(
                          (odp) => odp.oznaczenie === item.poprawna,
                        )?.tresc
                      }
                    </Latex>
                  </>
                )}
              </div>
            ))}
        </>
      )}
      {!isFinished && (
        <div className="questions">
          <ol>
            {tasks.map((item) => {
              const key = item.id;

              return (
                <li key={key}>
                  <Latex className="math">{item.tresc}</Latex>
                  <div className="img-container">
                    {item.img?.src && (
                      <img
                        className="img-tresc-zadania"
                        src={item.img.src}
                        alt={item.img.alt ?? ""}
                      />
                    )}
                  </div>

                  {/* <div>Poprawna : {item.poprawna}</div>
                  <div>
                    Poprawna stwierdzenia: {item?.stwierdzenia?.[0]?.poprawna}
                  </div>
                  <div>
                    Poprawna stwierdzenia: {item?.stwierdzenia?.[1]?.poprawna}
                  </div> */}

                  <div className="answers odpowiedzi">
                    {item.odpowiedzi?.map((odp, index) => (
                      <label key={index}>
                        <div className="answer">
                          <input
                            type="radio"
                            name={key}
                            value={odp.oznaczenie}
                            checked={selected[key] === odp.oznaczenie}
                            onChange={() =>
                              setSelected((prev) => ({
                                ...prev,
                                [key]: odp.oznaczenie,
                              }))
                            }
                          />
                          <span className="answer-letter">
                            {odp.oznaczenie}
                          </span>
                          <span className="answer-text">
                            <Latex>{odp.tresc}</Latex>
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="answers">
                    {item.stwierdzenia?.map((s, si) => {
                      const sKey = `${key}-${si}`;

                      return (
                        <div className="statement" key={sKey}>
                          <p>
                            <Latex>{s.tresc}</Latex>
                          </p>

                          <div className="answers stwierdzenia">
                            {s.odpowiedzi.map((o, i) => (
                              <label key={i}>
                                <div className="answer true-false" key={o}>
                                  <input
                                    type="radio"
                                    name={sKey}
                                    value={o}
                                    checked={selected[sKey] === o}
                                    onChange={() =>
                                      setSelected((prev) => ({
                                        ...prev,
                                        [sKey]: o,
                                      }))
                                    }
                                  />
                                  <span className="answer-letter">{o}</span>
                                </div>
                              </label>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {tasks.length > 0 && !isFinished && (
        <button type="button" className="btn" onClick={saveResults}>
          Sprawdź wynik
        </button>
      )}
    </main>
  );
}
