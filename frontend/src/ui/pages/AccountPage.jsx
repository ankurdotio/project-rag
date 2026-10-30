import { ArrowUpRight, Check, LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth, useAuthActions } from "../../hooks/useAuth";
import { toApiError } from "../../api/client";
import { Brand } from "../components/Brand";
import { Button } from "../components/Button";

export function AccountPage() {
  const { user } = useAuth();
  const { logout, pending } = useAuthActions();
  const [error, setError] = useState(null);
  useEffect(() => { document.title = "Your account | Aurea"; }, []);
  if (!user) return null;
  const initials = user.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const joined = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(user.createdAt));
  async function signOut() {
    setError(null);
    try { await logout(); }
    catch (failure) { setError(toApiError(failure).message); }
  }
  return (
    <div className="account-layout">
      <header className="account-header">
        <Brand />
        <span className="account-nav-label">YOUR PERSONAL SPACE</span>
        <button className="signout-link" onClick={() => void signOut()} disabled={pending}>
          <LogOut size={16} aria-hidden="true" />{pending ? "Signing out..." : "Sign out"}
        </button>
      </header>
      <main id="main-content" className="account-main">
        <div className="account-intro">
          <div><p className="eyebrow">A MOMENT FOR YOU</p><h1>Welcome home, {user.name.split(" ")[0]}.</h1>
            <p>A little less noise. A space that's entirely yours.</p></div>
          <span className="member-badge"><span /> YOU'RE RIGHT WHERE YOU BELONG</span>
        </div>
        {error && <p role="alert" className="error-banner mb-6">{error}</p>}
        <div className="account-grid">
          <section className="profile-card" aria-labelledby="profile-title">
            <div className="card-heading"><h2 id="profile-title">Your profile</h2><UserRound size={18} aria-hidden="true" /></div>
            <div className="profile-identity"><div className="avatar">{initials}</div>
              <div><h3>{user.name}</h3><span>Member since {joined}</span></div></div>
            <dl className="profile-details">
              <div><dt>FULL NAME</dt><dd>{user.name}</dd></div>
              <div><dt>EMAIL ADDRESS</dt><dd><Mail size={15} aria-hidden="true" />{user.email}</dd></div>
              <div><dt>ACCOUNT STATUS</dt><dd className="active-status"><Check size={14} aria-hidden="true" /> Active</dd></div>
            </dl>
            <p className="profile-footnote">The essentials, all in one place.</p>
          </section>
          <div className="space-y-6">
            <section className="welcome-card">
              <span className="eyebrow text-rose">ROOM TO BREATHE</span>
              <h2>Simply yours.<br />From the very start.</h2>
              <p>Your account is ready. Settle in, take a breath, and make yourself at home.</p>
              <span className="welcome-symbol" aria-hidden="true">a.</span>
            </section>
            <section className="session-card" aria-labelledby="session-title">
              <div className="flex items-center justify-between"><ShieldCheck size={23} strokeWidth={1.4} aria-hidden="true" />
                <span className="session-badge">AUTHENTICATED</span></div>
              <h2 id="session-title">A secure connection.</h2>
              <p>Your session is active. When you're finished, sign out to keep your space private.</p>
              <Button className="button-outline w-full" pending={pending} onClick={() => void signOut()}>
                {pending ? "Signing out..." : "Sign out of your account"}<ArrowUpRight size={16} className="ml-auto" aria-hidden="true" />
              </Button>
            </section>
          </div>
        </div>
        <div className="account-bottom"><span className="tiny-diamond" aria-hidden="true" /><p>Good things begin with a little space.</p></div>
      </main>
      <footer className="account-footer"><span>© {new Date().getFullYear()} Aurea</span><span>THOUGHTFULLY SIMPLE. UNIQUELY YOURS.</span></footer>
    </div>
  );
}
