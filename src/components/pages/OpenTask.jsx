import Latex from "react-latex-next";
import openTasks from "../../assets/zadania-otwarte.json";
import { useState } from "react";
import Dzialy from "../Dzialy";

export default function OpenTask() {
  const [selected, setSelected] = useState([]);

  function pickRandom3() {
    setSelected(openTasks.sort(() => Math.random() - 0.5).slice(0, 18));
  }

  return (
    <main>
      <Dzialy className="dzial-zadania-otwarte" />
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
