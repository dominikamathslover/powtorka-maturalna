import { ResultsContext } from "../context/ResultsContext";
import { useContext } from "react";

export default function Stats() {
  const { results, dispatch } = useContext(ResultsContext);

  const iloscPoprawnych = results.reduce((suma, r) => suma + r.score, 0);
  const iloscWszystkich = results.reduce((suma, r) => suma + r.total, 0);

  return (
    <main>
      {results.length !== 0 ? (
        <>
          <h2>Wyniki testów</h2>
          {[...results].reverse().map((res) => (
            <div className="stats-wyniki-testow">
              <span key={res.id}>
                {new Date(res.data).toLocaleDateString("pl-PL")}
              </span>
              <span>
                {res.dzial
                  ? res.dzial[0].toUpperCase() + res.dzial.slice(1)
                  : "Test ogólny"}
                :
              </span>
              <span>
                {res.score}/{res.total}
              </span>
            </div>
          ))}
          <h2>Podsumowanie</h2>

          <p>{Math.round((iloscPoprawnych / iloscWszystkich) * 100)}%</p>
          <button className="btn" onClick={() => dispatch({ type: "clear" })}>
            Wyczyść wyniki
          </button>
        </>
      ) : (
        "Wykonaj pierwszy test"
      )}
    </main>
  );
}
