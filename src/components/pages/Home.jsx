import { Link } from "react-router";

export default function Home() {
  return (
    <main className="main-home">
      <div>
        <h1 className="home-title">Wybierz kategorię zadań</h1>
        <Link className="btn btn-link" to="/test">
          Zadania zamknięte
        </Link>
        <Link className="btn btn-link" to="/zadania-otwarte">
          Zadania otwarte
        </Link>
      </div>
      <div className="home-bottom">
        <h2>Sprawdź swoje statystyki z zadań zamkniętych</h2>
        <Link className="btn btn-link" to="/statystyki">
          Statystyki
        </Link>
      </div>
    </main>
  );
}
