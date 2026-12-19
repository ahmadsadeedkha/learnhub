import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Notice from "../components/Notice";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(form);
      navigate(location.state?.from?.pathname || location.state?.from || "/dashboard", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-page"><div className="auth-side"><div className="auth-side-inner"><Link className="brand brand-light" to="/"><span className="brand-mark"><BookOpen size={19} /></span><span>learn<span className="brand-accent">hub</span></span></Link><span className="section-kicker">GOOD TO HAVE YOU BACK</span><h1>Your next<br />chapter is<br /><em>waiting.</em></h1><p>Pick up where you left off. There’s always something new to learn.</p><Link className="text-link text-link-light" to="/courses">Explore the library <ArrowRight size={16} /></Link><span className="auth-side-spark">✳</span></div></div><section className="auth-form-wrap"><Link className="back-link auth-back" to="/"><ArrowLeft size={16} /> Back home</Link><form className="auth-form" onSubmit={submit}><span className="section-kicker">YOUR LEARNING, RIGHT WHERE YOU LEFT IT</span><h2>Welcome back<span className="heading-period">.</span></h2><p>Sign in to keep your momentum going.</p><Notice>{error}</Notice><label>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label><label>Password<input type="password" autoComplete="current-password" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Your password" /></label><button className="button button-dark auth-submit" disabled={busy}>{busy ? "Signing you in…" : "Log in"} <ArrowRight size={17} /></button><div className="auth-switch">New around here? <Link to="/register">Create an account</Link></div></form><span className="auth-bottom-note">A LITTLE PROGRESS IS STILL PROGRESS <i>✳</i></span></section></main>;
}
