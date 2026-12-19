import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Notice from "../components/Notice";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signUp(form);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-page"><div className="auth-side"><div className="auth-side-inner"><Link className="brand brand-light" to="/"><span className="brand-mark"><BookOpen size={19} /></span><span>learn<span className="brand-accent">hub</span></span></Link><span className="section-kicker">A LITTLE CURIOUS?</span><h1>There’s room<br />to grow from<br /><em>right here.</em></h1><p>Make space for the skills, ideas, and possibilities waiting around the corner.</p><Link className="text-link text-link-light" to="/courses">Meet your next course <ArrowRight size={16} /></Link><span className="auth-side-spark">✳</span></div></div><section className="auth-form-wrap"><Link className="back-link auth-back" to="/"><ArrowLeft size={16} /> Back home</Link><form className="auth-form" onSubmit={submit}><span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span><h2>Come on in<span className="heading-period">.</span></h2><p>One account. Plenty of room to learn.</p><Notice>{error}</Notice><label>Your name<input autoComplete="name" required maxLength={80} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="How should we call you?" /></label><label>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label><label>Password<input type="password" autoComplete="new-password" minLength={8} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" /><span className="input-hint">Use at least 8 characters to keep your account secure.</span></label><label>I’m here as<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}><option value="student">A student, ready to learn</option><option value="instructor">An instructor, ready to teach</option></select></label><button className="button button-dark auth-submit" disabled={busy}>{busy ? "Creating your account…" : "Create account"} <ArrowRight size={17} /></button><div className="auth-switch">Already have an account? <Link to="/login">Log in</Link></div></form><span className="auth-bottom-note">NO PRESSURE, JUST POSSIBILITY <i>✳</i></span></section></main>;
}
