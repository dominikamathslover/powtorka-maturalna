import Latex from "react-latex-next";
import openTasks from "../../assets/zadania-otwarte.json";
import { useState } from "react";
import Dzialy from "../Dzialy";
import { useSearchParams } from "react-router";
import shuffleFisherYates from "../../utils/shuffleFisherYates";

export default function OpenTask() {
  const [selected, setSelected] = useState([]);
  const [searchParams] = useSearchParams();
  const dzial = searchParams.get("dzial");

  function pickRandom3() {
    const zadania = dzial
      ? openTasks.filter((zadanie) =>
          zadanie.dzialy.includes(dzial.toLocaleLowerCase()),
        )
      : openTasks;
    setSelected(shuffleFisherYates(zadania).slice(0, 3));
  }

  return (
    <main>
      <Dzialy className="dzial-zadania" />
      <p>Tutaj przećwiczysz rozwiązywanie zadań otwartych.</p>
      <p>
        Jeśli interesuje Cię konkretny temat zaznacz jeden z działów powyżej.
      </p>
      <p>
        Zapisz swoje rozwiązania, w razie wątpliwości skontaktuj się ze swoim
        nauczycielem matematyki lub sprawdzaj je zgodnie z kluczem odpowiedzi
        CKE.
      </p>
      <button className="btn" onClick={pickRandom3}>
        Wybierz zadania
      </button>
      <div className="questions">
        {selected &&
          selected.map((item, index) => (
            <div key={index} className="zadanie-otwarte">
              <div className="numer-zadania">Zadanie {index + 1}.</div>{" "}
              <Latex>{item.tresc}</Latex>
              <div className="img-container">
                {item.img?.src && (
                  <img
                    className="img-tresc-zadania"
                    src={item.img.src}
                    alt={item.img.alt ?? ""}
                  />
                )}
              </div>
            </div>
          ))}
      </div>
    </main>
  );
}
