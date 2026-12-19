import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Notice from "../components/Notice";
import { useAuth } from "../context/AuthContext";
import api, { getErrorMessage } from "../services/api";

export default function CourseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    api.get(`/courses/${id}`)
      .then(({ data }) => setCourse(data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [id]);

  async function enroll() {
    if (!user) return navigate("/login", { state: { from: `/courses/${id}` } });
    if (user.role !== "student") return setError("Only student accounts can enroll in courses.");
    setEnrolling(true);
    setError("");
    try {
      await api.post("/enroll", { courseId: id });
      setSuccess("You’re in! This course is now in your learning dashboard.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setEnrolling(false);
    }
  }

  if (loading) return <main className="page-loading">Loading course…</main>;
  if (!course) return <main className="catalog-page"><Notice>{error || "Course not found."}</Notice><Link className="text-link" to="/courses"><ArrowLeft size={16} /> Back to courses</Link></main>;

  return (
    <main className="detail-page">
      <Link className="back-link" to="/courses"><ArrowLeft size={16} /> All courses</Link>
      <div className="detail-layout">
        <section className="detail-main">
          <div className="detail-cover"><span>{course.category}</span><strong>{course.title}</strong><i>✳</i></div>
          <div className="detail-copy">
            <span className="section-kicker">A COURSE FOR YOUR NEXT CHAPTER</span>
            <h1>{course.title}</h1>
            <p className="detail-description">{course.description}</p>
            <div className="detail-author"><span className="avatar avatar-large">{course.instructor?.name?.charAt(0) || "L"}</span><div><span>YOUR INSTRUCTOR</span><strong>{course.instructor?.name || "LearnHub instructor"}</strong></div></div>
            <div className="detail-divider" />
            <div className="detail-learn"><h2>What you’ll find inside</h2><div><CheckCircle2 size={17} /> Practical ideas you can put to work right away</div><div><CheckCircle2 size={17} /> A flexible format that fits your schedule</div><div><CheckCircle2 size={17} /> Space to learn at your own pace</div></div>
            <div className="lessons-section"><h2><BookOpen size={18} /> Course lessons <span>{course.lessons?.length || 0}</span></h2>{course.lessons?.length ? course.lessons.map((lesson, index) => <div className="lesson-row" key={lesson._id}><span>{String(index + 1).padStart(2, "0")}</span><div><strong>{lesson.title}</strong>{lesson.description && <p>{lesson.description}</p>}</div>{lesson.url && <a href={lesson.url} target="_blank" rel="noreferrer">Open lesson <ArrowRight size={14} /></a>}</div>) : <p className="subtle-copy">The instructor is preparing the first lessons.</p>}</div>
          </div>
        </section>
        <aside className="enroll-card">
          <span className="section-kicker">YOUR NEXT STEP</span><h2>Ready when<br />you are.</h2>
          <p>Learn a new skill in a way that works for you.</p>
          <div className="enroll-facts"><span><Clock3 size={16} /> Go at your pace</span><span><GraduationCap size={16} /> Learn by doing</span></div>
          <div className="enroll-price">{Number(course.price) === 0 ? "Free" : `$${Number(course.price).toFixed(2)}`}<span>one-time access</span></div>
          <Notice>{error}</Notice><Notice kind="success">{success}</Notice>
          {!success && <button className="button button-dark enroll-button" onClick={enroll} disabled={enrolling}>{enrolling ? "Adding you…" : user?.role === "instructor" || user?.role === "admin" ? "Student enrollment" : "Enroll in this course"} <ArrowRight size={17} /></button>}
          {success && <Link className="button button-dark enroll-button" to="/dashboard">Go to my courses <ArrowRight size={17} /></Link>}
          <span className="enroll-footnote">Small steps count. Start whenever you like.</span>
        </aside>
      </div>
    </main>
  );
}
