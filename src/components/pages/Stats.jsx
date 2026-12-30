import { ResultsContext } from "../context/ResultsContext";
import { useContext } from "react";
import zadania from "../../assets/zadania-zamkniete.json";
import { statystykiDzialow } from "../../utils/statystykiDzialow";

const wielkaLitera = (tekst) => tekst[0].toUpperCase() + tekst.slice(1);

export default function Stats() {
  const { results, dispatch } = useContext(ResultsContext);

  if (results.length === 0) {
    return <main>Wykonaj pierwszy test</main>;
  }

  const poprawne = results.reduce((suma, r) => suma + r.score, 0);
  const wszystkie = results.reduce((suma, r) => suma + r.total, 0);
  const dzialy = statystykiDzialow(results, zadania);

  return (
    <main>
      <section>
        <div className="wyniki-ogolne">
          <h2>Wyniki testów</h2>
          <div className="wyniki-ogolne-lista">
            {[...results].reverse().map((res) => (
              <div
                key={res.id}
                className="stats-wyniki-testow stats-wyniki-testow-ogolne"
              >
                <span>{new Date(res.data).toLocaleDateString("pl-PL")}</span>
                <span>
                  {res.dzial ? wielkaLitera(res.dzial) : "Test ogólny"}
                </span>
                <span>
                  {res.score}/{res.total}
                </span>
              </div>
            ))}
          </div>

          <h2>Podsumowanie</h2>
          <h1 className="wynik-ogolny">
            {wszystkie ? Math.round((poprawne / wszystkie) * 100) : 0}%
          </h1>
        </div>

        <div className="wyniki-szczegolowe">
          <h2>Wyniki według działów</h2>
          {dzialy.map((d) => (
            <div
              key={d.dzial}
              className="stats-wyniki-testow stats-wyniki-szczegolowe"
            >
              <span>{wielkaLitera(d.dzial)}</span>
              <progress
                className="pasek-progresu"
                value={d.poprawne}
                max={d.wszystkie}
              />
              <span>
                {d.poprawne}/{d.wszystkie} ({d.procent}%)
              </span>
            </div>
          ))}
        </div>
      </section>

      <button className="btn" onClick={() => dispatch({ type: "clear" })}>
        Wyczyść wyniki
      </button>
    </main>
  );
}
