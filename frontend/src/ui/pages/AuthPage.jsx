import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useAuthForm } from "../../hooks/useAuthForm";
import { AuthLayout } from "../components/AuthLayout";
import { Button } from "../components/Button";
import { FormField } from "../components/FormField";

export function AuthPage({ registration = false }) {
  const { status, notice } = useAuth();
  const form = useAuthForm(registration);
  useEffect(() => { document.title = `${registration ? "Create an account" : "Sign in"} | Aurea`; }, [registration]);
  if (status === "authenticated") return <Navigate to="/account" replace />;
  return (
    <AuthLayout registration={registration}>
      <section className="auth-form-content" aria-labelledby="form-title">
        <p className="eyebrow">{registration ? "YOUR NEXT CHAPTER" : "YOUR PERSONAL SPACE"}</p>
        <h2 id="form-title">{registration ? "Make yourself at home." : "Welcome back."}</h2>
        <p className="form-description">{registration
          ? "A fresh start, with just a few details."
          : "Good to see you again. Sign in to your account."}</p>
        {notice && <p className="notice" role="status">{notice}</p>}
        {form.error && <p className="error-banner" role="alert">{form.error}</p>}
        <form onSubmit={form.onSubmit} noValidate aria-label={registration ? "Create account" : "Sign in"}>
          <fieldset disabled={form.pending} className="space-y-5">
            {registration && <FormField id="name" name="name" label="Full name" autoComplete="name"
              placeholder="Your full name" required maxLength={50} value={form.values.name}
              onChange={(event) => form.change("name", event.target.value)} error={form.errors.name} />}
            <FormField id="email" name="email" type="email" label="Email address" autoComplete="email"
              placeholder="you@example.com" required value={form.values.email}
              onChange={(event) => form.change("email", event.target.value)} error={form.errors.email} />
            <FormField id="password" name="password" type="password" label="Password"
              autoComplete={registration ? "new-password" : "current-password"}
              placeholder={registration ? "Create a strong password" : "Enter your password"}
              required value={form.values.password} onChange={(event) => form.change("password", event.target.value)}
              error={form.errors.password} hint={registration ? "At least 8 characters, with a letter and a number." : undefined} />
            <Button type="submit" pending={form.pending} className="w-full mt-2">
              {form.pending ? (registration ? "Creating your account..." : "Signing you in...")
                : (registration ? "Create account" : "Sign in")}
              {!form.pending && <ArrowRight size={17} aria-hidden="true" className="ml-auto" />}
            </Button>
          </fieldset>
        </form>
        <p className="form-switch">{registration ? "Already feel at home?" : "A new beginning?"}{" "}
          <Link className="text-link" to={registration ? "/login" : "/register"}>
            {registration ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </section>
    </AuthLayout>
  );
}
