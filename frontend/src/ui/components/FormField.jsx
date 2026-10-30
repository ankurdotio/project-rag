import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export function FormField({ label, error, hint, id, type, ...props }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="relative">
        <input
          {...props}
          id={id}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={isPassword ? "pr-14" : ""}
        />
        {isPassword && (
          <button type="button" className="password-toggle" onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible}>
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error ? <p id={`${id}-error`} className="field-error" role="alert">{error}</p>
        : hint ? <p id={`${id}-hint`} className="field-hint">{hint}</p> : null}
    </div>
  );
}
