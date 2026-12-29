import Latex from "react-latex-next";

export default function Result({ score, tasks, isCorrect }) {
  return (
    <>
      <div className="wynik-testu">
        <h3 className="title-wynik">
          Twój wynik: {score}/{tasks.length}
        </h3>
      </div>
      {score !== tasks.length && (
        <h2 className="title-bledne">Błędnie rozwiązane zadania:</h2>
      )}
      <ol>
        {tasks
          .filter((item) => !isCorrect(item))
          .map((item) => (
            <li className="bledne-zadanie" key={item.id}>
              <Latex className="tresc-zadania">{item.tresc}</Latex>
              <div className="img-container">
                {item.img?.src && (
                  <img
                    className="img-tresc-zadania"
                    src={item.img.src}
                    alt={item.img.alt ?? ""}
                  />
                )}
              </div>
              {item.stwierdzenia ? (
                item.stwierdzenia.map((stwierdzenie, i) => (
                  <div key={i}>
                    <p>
                      {i + 1}.{" "}
                      <Latex className="tresc-zadania">
                        {stwierdzenie.tresc}
                      </Latex>
                    </p>
                    <p className="poprawna-odpowiedz">
                      Poprawna odpowiedź: {stwierdzenie.poprawna}
                    </p>
                  </div>
                ))
              ) : (
                <div className="poprawna-odpowiedz">
                  <p>Poprawna odpowiedź: {item.poprawna}</p>
                  <Latex>
                    {
                      item.odpowiedzi.find(
                        (odp) => odp.oznaczenie === item.poprawna,
                      )?.tresc
                    }
                  </Latex>
                </div>
              )}
            </li>
          ))}
      </ol>
    </>
  );
}
