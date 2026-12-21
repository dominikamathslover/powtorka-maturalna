import { ResultsContext } from "../context/ResultsContext";
import { useContext } from "react";

export default function Stats() {
  const { results, dispatch } = useContext(ResultsContext);
  const iloscPoprawnych = results
    .map((res) => res.score)
    .reduce((total, a) => total + a, 0);
  const iloscWszystkich = results
    .map((res) => res.total)
    .reduce((total, a) => total + a, 0);

  return (
    <main>
      {results.length !== 0 ? (
        <>
          <h2>Wyniki testów</h2>
          {results.map((res, idx) => (
            <p key={idx}>
              {res.score}/{res.total}
            </p>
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
