import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CourseDetail from "./pages/CourseDetail";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return <><Navbar /><Routes><Route path="/" element={<Home />} /><Route path="/courses" element={<Courses />} /><Route path="/courses/:id" element={<CourseDetail />} /><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /><Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} /><Route path="*" element={<main className="empty-state"><span>404</span><h1>That page wandered off.</h1><a className="button button-dark" href="/">Back to LearnHub</a></main>} /></Routes><footer className="site-footer"><div className="footer-brand"><span className="brand-mark"><span>✳</span></span> learn<span className="brand-accent">hub</span></div><span>Make room for what’s next.</span><span>© {new Date().getFullYear()} LearnHub</span></footer></>;
}
