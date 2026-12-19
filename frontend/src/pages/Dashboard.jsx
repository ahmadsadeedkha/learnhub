import { ArrowRight, BookOpen, GraduationCap, Plus, Save, Trash2, Users, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Notice from "../components/Notice";
import { useAuth } from "../context/AuthContext";
import api, { getErrorMessage } from "../services/api";

const blankCourse = { title: "", description: "", category: "", price: "0" };

export default function Dashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [form, setForm] = useState(blankCourse);
  const [lessonForms, setLessonForms] = useState({});
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadData = useCallback(async () => {
    setError("");
    try {
      if (user.role === "student") {
        const { data } = await api.get("/my-courses");
        setEnrollments(data);
      } else {
        const { data } = await api.get("/courses");
        setCourses(user.role === "admin" ? data : data.filter((course) => course.instructor?._id === user.id || course.instructor === user.id));
        if (user.role === "admin") {
          const [stats, allUsers] = await Promise.all([api.get("/admin/analytics"), api.get("/admin/users")]);
          setAnalytics(stats.data);
          setUsers(allUsers.data);
        }
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }, [user]);

  useEffect(() => { loadData(); }, [loadData]);

  function startEdit(course) {
    setEditingId(course._id);
    setForm({ title: course.title, description: course.description, category: course.category, price: String(course.price) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveCourse(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      if (editingId) {
        await api.put(`/courses/${editingId}`, form);
        setNotice("Your course has been updated.");
      } else {
        await api.post("/courses", form);
        setNotice("Your new course is live.");
      }
      setForm(blankCourse);
      setEditingId("");
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function deleteCourse(courseId) {
    if (!window.confirm("Delete this course? This cannot be undone.")) return;
    try {
      await api.delete(`/courses/${courseId}`);
      setNotice("Course deleted.");
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function addLesson(courseId, event) {
    event.preventDefault();
    try {
      await api.post(`/courses/${courseId}/lessons`, lessonForms[courseId]);
      setLessonForms({ ...lessonForms, [courseId]: { title: "", description: "", url: "" } });
      setNotice("Lesson added to your course.");
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function setProgress(enrollmentId, progress) {
    try {
      await api.patch(`/enrollments/${enrollmentId}/progress`, { progress });
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function updateRole(userId, role) {
    setError("");
    setNotice("");
    try {
      await api.patch(`/admin/users/${userId}/role`, { role });
      setNotice("Member role updated.");
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  const heading = user.role === "admin" ? "Your overview" : user.role === "instructor" ? "Your classroom" : "Your learning";

  return <main className="dashboard-page"><div className="dashboard-heading"><div><span className="section-kicker">{user.role.toUpperCase()} DASHBOARD</span><h1>{heading}<span className="heading-period">.</span></h1><p>Good to see you, {user.name.split(" ")[0]}. Here’s where your next step begins.</p></div><span className="dashboard-user"><span className="avatar avatar-large">{user.name.charAt(0).toUpperCase()}</span><span><strong>{user.name}</strong><small>{user.role}</small></span></span></div><Notice>{error}</Notice><Notice kind="success">{notice}</Notice>
    {user.role === "student" && <section className="dashboard-panel"><div className="panel-heading"><div><span className="section-kicker">KEEP YOUR MOMENTUM</span><h2>Courses you’re taking</h2></div><Link className="text-link" to="/courses">Find another course <ArrowRight size={15} /></Link></div>{enrollments.length ? <div className="enrollment-list">{enrollments.map((item) => <article className="enrollment-item" key={item._id}><span className="enrollment-icon"><BookOpen size={20} /></span><div className="enrollment-info"><span>{item.course?.category}</span><h3>{item.course?.title}</h3><p>with {item.course?.instructor?.name || "LearnHub instructor"}</p><div className="progress-track"><span style={{ width: `${item.progress}%` }} /></div><small>{item.progress}% complete</small></div><div className="enrollment-actions"><Link to={`/courses/${item.course?._id}`} className="text-link">Continue <ArrowRight size={15} /></Link><label>Progress <select value={item.progress} onChange={(event) => setProgress(item._id, Number(event.target.value))}><option value="0">Not started</option><option value="25">25%</option><option value="50">50%</option><option value="75">75%</option><option value="100">Complete</option></select></label></div></article>)}</div> : <div className="empty-state compact-empty"><span>✳</span><h2>Your next course is out there.</h2><p>Find something that sparks your curiosity and start learning.</p><Link className="button button-dark" to="/courses">Explore courses <ArrowRight size={16} /></Link></div>}</section>}
    {["instructor", "admin"].includes(user.role) && <>
      <section className="dashboard-panel course-editor"><div className="panel-heading"><div><span className="section-kicker">{editingId ? "MAKE IT EVEN BETTER" : "SHARE WHAT YOU KNOW"}</span><h2>{editingId ? "Edit your course" : "Create a course"}</h2></div>{editingId && <button className="icon-button" onClick={() => { setEditingId(""); setForm(blankCourse); }} aria-label="Cancel editing"><X size={18} /></button>}</div><form className="editor-form" onSubmit={saveCourse}><label>Course title<input required maxLength={120} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Give your course a name" /></label><label>Category<input required maxLength={60} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="e.g. Design, Business, Technology" /></label><label className="full-field">Description<textarea required maxLength={5000} rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What will learners take away?" /></label><label>Price (USD)<input type="number" min="0" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label><button className="button button-dark editor-submit"><Save size={16} /> {editingId ? "Save changes" : "Publish course"} <ArrowRight size={15} /></button></form></section>
      <section className="dashboard-panel"><div className="panel-heading"><div><span className="section-kicker">YOUR WORK, OUT IN THE WORLD</span><h2>Your courses <span className="count-badge">{courses.length}</span></h2></div></div>{courses.length ? <div className="instructor-course-list">{courses.map((course) => <article className="instructor-course" key={course._id}><div className="instructor-course-top"><div><span className="section-kicker">{course.category}</span><h3>{course.title}</h3><p>{course.description}</p></div><div className="course-actions"><button className="icon-button" onClick={() => startEdit(course)} aria-label={`Edit ${course.title}`}><Save size={17} /></button><button className="icon-button danger-icon" onClick={() => deleteCourse(course._id)} aria-label={`Delete ${course.title}`}><Trash2 size={17} /></button></div></div><div className="lesson-manager"><strong>Lessons ({course.lessons?.length || 0})</strong><form className="lesson-form" onSubmit={(event) => addLesson(course._id, event)}><input required placeholder="Lesson title" value={lessonForms[course._id]?.title || ""} onChange={(event) => setLessonForms({ ...lessonForms, [course._id]: { ...lessonForms[course._id], title: event.target.value } })} /><input placeholder="Lesson URL (optional)" value={lessonForms[course._id]?.url || ""} onChange={(event) => setLessonForms({ ...lessonForms, [course._id]: { ...lessonForms[course._id], url: event.target.value } })} /><button className="button button-outline"><Plus size={15} /> Add lesson</button></form></div></article>)}</div> : <p className="subtle-copy">Your courses will appear here once you publish the first one.</p>}</section>
    </>}
    {user.role === "admin" && <><section className="stat-grid">{[["People learning", analytics?.users || 0, Users], ["Courses", analytics?.courses || 0, BookOpen], ["Enrollments", analytics?.enrollments || 0, GraduationCap]].map(([label, value, Icon]) => <article className="stat-card" key={label}><Icon size={20} /><span>{label}</span><strong>{value}</strong></article>)}</section><section className="dashboard-panel"><div className="panel-heading"><div><span className="section-kicker">THE LEARNHUB COMMUNITY</span><h2>Members <span className="count-badge">{users.length}</span></h2></div></div><div className="user-table"><div className="user-table-head"><span>NAME</span><span>EMAIL</span><span>ROLE</span><span>JOINED</span></div>{users.map((member) => <div className="user-table-row" key={member._id}><strong>{member.name}</strong><span>{member.email}</span><select className="role-management" value={member.role} disabled={member._id === user.id} onChange={(event) => updateRole(member._id, event.target.value)} aria-label={`Role for ${member.name}`}><option value="student">student</option><option value="instructor">instructor</option><option value="admin">admin</option></select><span>{new Date(member.createdAt).toLocaleDateString()}</span></div>)}</div></section></>}
  </main>;
}
