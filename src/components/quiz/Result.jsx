import Latex from "react-latex-next";

export default function Result({ score, tasks, isCorrect }) {
  return (
    <>
      <h2>
        Twój wynik: {score}/{tasks.length}
      </h2>

      {tasks
        .filter((item) => !isCorrect(item))
        .map((item) => (
          <div key={item.id}>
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
  );
}
