import Dzialy from "../Dzialy";

export default function Home() {
  return (
    <main>
      <h2 className="home-title">Wybierz dział </h2>
      <Dzialy className="dzial-home" />
      <h2 className="home-title">Wybierz poziom</h2>
      <div className="poziomy">
        <div className="poziom">Podstawowy</div>
        <div className="poziom">Rozszerzony</div>
      </div>
    </main>
  );
}
