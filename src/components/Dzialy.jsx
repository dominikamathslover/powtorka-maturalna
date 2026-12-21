import dzialy from "../assets/dzialy";
import { Link } from "react-router";

export default function Dzialy({ className = "", ukryj = [] }) {
  return (
    <div className="dzialy">
      {dzialy
        .filter((dzial) => !ukryj.includes(dzial))
        .map((dzial) => (
          <Link
            className={`dzial ${className}`}
            key={dzial}
            to={`?dzial=${encodeURIComponent(dzial)}`}
          >
            <h3>
              {dzial.toUpperCase()[0]}
              {dzial.slice(1)}
            </h3>
          </Link>
        ))}
    </div>
  );
}
