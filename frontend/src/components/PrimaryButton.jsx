function PrimaryButton({ text, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="btn btn-primary w-100"
    >
      {text}
    </button>
  );
}

export default PrimaryButton;