import { LoaderCircle } from "lucide-react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth, useSession } from "../hooks/useAuth";
import { AccountPage } from "./pages/AccountPage";
import { AuthPage } from "./pages/AuthPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { Brand } from "./components/Brand";
import { Button } from "./components/Button";

export function App() {
  const { status, error } = useAuth();
  const { restore } = useSession();
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {status === "checking" ? (
        <main id="main-content" className="status-page"><Brand />
          <LoaderCircle className="animate-spin text-burgundy" aria-hidden="true" />
          <p role="status">Making room for you...</p></main>
      ) : status === "error" ? (
        <main id="main-content" className="status-page"><Brand /><h1>Let's reconnect.</h1>
          <p role="alert">{error}</p><Button onClick={() => void restore()}>Try again</Button></main>
      ) : (
        <Routes>
          <Route path="/" element={<Navigate to={status === "authenticated" ? "/account" : "/login"} replace />} />
          <Route path="/login" element={<AuthPage key="login" />} />
          <Route path="/register" element={<AuthPage key="register" registration />} />
          <Route path="/account" element={status === "authenticated" ? <AccountPage /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </>
  );
}
