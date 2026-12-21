export default function AnswerOption({
  name,
  value,
  checked,
  onChange,
  className = "",
  children,
}) {
  return (
    <label>
      <div className={`answer ${className}`}>
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
        />
        <span className="answer-letter">{value}</span>
        {children && <span className="answer-text">{children}</span>}
      </div>
    </label>
  );
}
