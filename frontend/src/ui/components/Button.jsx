import { LoaderCircle } from "lucide-react";

export function Button({
  pending = false,
  children,
  className = "",
  disabled,
  ...props
}) {
  return (
    <button className={`button ${className}`} disabled={disabled || pending} aria-busy={pending} {...props}>
      {pending && <LoaderCircle aria-hidden="true" size={17} className="animate-spin" />}
      {children}
    </button>
  );
}
