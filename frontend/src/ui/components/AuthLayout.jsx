import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";
import { Brand } from "./Brand";

export function AuthLayout({ registration, children }) {
  return (
    <div className="auth-layout">
      <aside className="brand-panel">
        <Brand light />
        <div className="brand-story">
          <div className="story-rule" />
          <p className="eyebrow text-rose">A SPACE TO CALL YOUR OWN</p>
          <h1>A little space.<br /><span>A fresh start.</span></h1>
          <p className="story-copy">Less noise. More possibility.<br />A simple, secure place to begin again.</p>
        </div>
        <div className="architectural-art" aria-hidden="true">
          <svg viewBox="0 0 500 290" fill="none">
            <path d="M65 290V170a185 185 0 0 1 370 0v120M95 290V170a155 155 0 0 1 310 0v120M125 290V170a125 125 0 0 1 250 0v120M155 290V170a95 95 0 0 1 190 0v120M185 290V170a65 65 0 0 1 130 0v120M0 250h500M250 0v290" />
            <circle cx="250" cy="170" r="13" />
          </svg>
        </div>
        <div className="brand-bottom"><span>THOUGHTFULLY SIMPLE. UNIQUELY YOURS.</span><span>01 / 01</span></div>
      </aside>
      <main id="main-content" className="auth-main">
        <header className="auth-header">
          <div className="mobile-brand"><Brand /></div>
          <p>{registration ? "Already a member?" : "New here?"}{" "}
            <Link to={registration ? "/login" : "/register"} className="text-link">
              {registration ? "Sign in" : "Create an account"}<ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </header>
        <div className="auth-form-area">
          {children}
          <p className="security-note"><LockKeyhole size={13} aria-hidden="true" /> Your space. Secure by design.</p>
        </div>
        <footer className="auth-footer"><span>© {new Date().getFullYear()} Aurea</span><span>SIMPLICITY, BY INTENTION.</span></footer>
      </main>
    </div>
  );
}
