import "../styles/Button.css";

function Button({
  text,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      className={`custom-button ${className}`}
      type={type}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;