import dzialy from "../assets/dzialy";

export default function Dzialy({ className = "" }) {
  return (
    <div className="dzialy">
      {dzialy.map((dzial) => (
        <div className={`dzial ${className}`} key={dzial}>
          <h3>{dzial}</h3>
        </div>
      ))}
    </div>
  );
}
