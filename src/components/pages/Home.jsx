import { Link } from "react-router";

export default function Home() {
  return (
    <main>
      <h1 className="home-title">Wybierz kategorię zadań</h1>
      <Link className="btn btn-link" to="/test">
        Zadania zamknięte
      </Link>
      <Link className="btn btn-link" to="/zadania-otwarte">
        Zadania otwarte
      </Link>
    </main>
  );
}
