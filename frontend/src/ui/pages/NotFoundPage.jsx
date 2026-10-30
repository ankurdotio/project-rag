import { Link } from "react-router-dom";
import { Brand } from "../components/Brand";

export function NotFoundPage() {
  return <main id="main-content" className="status-page"><Brand /><p className="eyebrow">404 / A SMALL DETOUR</p>
    <h1>A little off the path.</h1><p>This page doesn't exist. Your space is still right here.</p>
    <Link to="/" className="button">Back to your space</Link></main>;
}
