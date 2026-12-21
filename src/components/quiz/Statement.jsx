import Latex from "react-latex-next";
import AnswerOption from "./AnswerOption";

export default function Statement({ statement, name, selected, onSelect }) {
  return (
    <div className="statement">
      <p>
        <Latex>{statement.tresc}</Latex>
      </p>

      <div className="answers stwierdzenia">
        {statement.odpowiedzi.map((o) => (
          <AnswerOption
            key={o}
            className="answer true-false"
            name={name}
            value={o}
            checked={selected === o}
            onChange={() => onSelect(o)}
          />
        ))}
      </div>
    </div>
  );
}
