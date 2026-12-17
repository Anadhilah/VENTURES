import React, { useState } from "react";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import logoMark from "../images/logo-mark.png";

export default function AdminLoginPage({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const password = String(data.get("password") || "");
    if (name.length < 2) {
      setError("Enter your admin name.");
      return;
    }
    if (password.length < 4) {
      setError("Enter a password of at least 4 characters.");
      return;
    }
    setError("");
    onLogin(name);
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-shell" aria-label="Admin login">
        <div className="admin-login-brand-panel">
          <a className="admin-login-back" href="#/"><ArrowLeft size={16} /> Back to storefront</a>
          <div className="admin-login-brand">
            <img src={logoMark} alt="Tawiah Ventures" />
            <div><p>TAWIAH VENTURES</p><span>Administration portal</span></div>
          </div>
          <div className="admin-login-brand-copy">
            <span className="admin-login-security"><ShieldCheck size={18} /> Secure workspace</span>
            <h1>Manage your catalogue.</h1>
            <p>Review products, update availability and keep building supplies ready for customers.</p>
          </div>
          <div className="admin-login-decoration" aria-hidden="true" />
        </div>
        <div className="admin-login-form-panel">
          <form className="admin-login-form" onSubmit={submit}>
            <div className="admin-login-icon"><LockKeyhole size={22} /></div>
            <p className="admin-login-kicker">Admin access</p>
            <h2>Welcome back</h2>
            <p className="admin-login-description">Sign in to open the product management dashboard.</p>
            <div className="admin-login-field">
              <label htmlFor="admin-login-name">Admin name</label>
              <input id="admin-login-name" name="name" required minLength="2" maxLength="60" autoComplete="username" placeholder="Enter your name" />
            </div>
            <div className="admin-login-field">
              <label htmlFor="admin-login-password">Password</label>
              <div className="admin-password-input">
                <input id="admin-login-password" name="password" type={showPassword ? "text" : "password"} required minLength="4" maxLength="100" autoComplete="current-password" placeholder="Enter your password" />
                <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((visible) => !visible)}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
            {error && <p className="admin-login-error" role="alert">{error}</p>}
            <button className="button admin-login-submit" type="submit">Continue to dashboard <ShieldCheck size={17} /></button>
            <p className="admin-login-note">Preview access — authentication is not enabled yet.</p>
          </form>
        </div>
      </section>
    </main>
  );
}
