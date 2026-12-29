import Latex from "react-latex-next";
import AnswerOption from "./AnswerOption";
import Statement from "./Statement";

export default function Task({ item, selected, onSelect }) {
  const key = item.id;

  return (
    <li>
      <p>
        [Zad.{item.numer_zadania}-{item.miesiac}.{item.rok}]
      </p>
      <Latex className="math">{item.tresc}</Latex>

      <div className="img-container">
        {item.img?.src && (
          <img
            className="img-tresc-zadania"
            src={item.img.src}
            alt={item.img.alt ?? ""}
          />
        )}
      </div>

      <div className="tymczasowe-do-spr-odp">
        <div>Poprawna : {item.poprawna}</div>
        <div>Poprawna stwierdzenia: {item?.stwierdzenia?.[0]?.poprawna}</div>
        <div>Poprawna stwierdzenia: {item?.stwierdzenia?.[1]?.poprawna}</div>
      </div>

      <div className="answers odpowiedzi">
        {item.odpowiedzi?.map((odp) => (
          <AnswerOption
            key={odp.oznaczenie}
            name={key}
            value={odp.oznaczenie}
            checked={selected[key] === odp.oznaczenie}
            onChange={() => onSelect(key, odp.oznaczenie)}
          >
            <Latex>{odp.tresc}</Latex>
          </AnswerOption>
        ))}
      </div>

      <div className="answers">
        {item.stwierdzenia?.map((s, si) => {
          const sKey = `${key}-${si}`;

          return (
            <Statement
              key={sKey}
              statement={s}
              name={sKey}
              selected={selected[sKey]}
              onSelect={(o) => onSelect(sKey, o)}
            />
          );
        })}
      </div>
    </li>
  );
}
