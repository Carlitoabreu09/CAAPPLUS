function PrimaryButton({ text, onClick, type = "button", disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="btn btn-primary w-100 py-2 px-4 fw-semibold rounded-3 shadow-sm"
    >
      {text}
    </button>
  );
}

export default PrimaryButton;
