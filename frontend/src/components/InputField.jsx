function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
}) {
  return (
    <div className="mb-3">
      {label && (
        <label className="form-label fw-semibold text-secondary small mb-1">
          {label}
        </label>
      )}

      <input
        type={type}
        className="form-control py-2 px-3 rounded-3 border-secondary-subtle shadow-none"
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default InputField;
