import { Link } from "react-router-dom";

export function Brand({ light = false }) {
  return (
    <Link to="/" aria-label="Aurea home" className={`brand ${light ? "text-ivory" : "text-burgundy"}`}>
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>AUREA<span className="brand-period">.</span></span>
    </Link>
  );
}
