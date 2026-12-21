
import "./Input_form.css";

function Input_form({
  icon,
  name,
  placeholder,
  value,
  onChange,
  type = "text",
  varient,
  error,
  disabled = false,
}) {
  return (
    <div className="input-field-wrapper">

      <div
        className={`input-container ${
          error ? "has-error" : ""
        } ${varient || ""}`}
      >
        {icon}

        {varient === "text_input" ? (
          <textarea
            className={varient}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            aria-invalid={Boolean(error)}
            disabled={disabled}
          />
        ) : (
          <input
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            aria-invalid={Boolean(error)}
            disabled={disabled}
          />
        )}
      </div>

      {error && (
        <p className="field-error">
          {error}
        </p>
      )}

    </div>
  );
}

export default Input_form;
