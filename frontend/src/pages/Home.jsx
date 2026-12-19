import { ArrowDownRight, ArrowRight, Check, Compass, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import Notice from "../components/Notice";

const steps = [
  { number: "01", title: "Find your next thing", text: "Explore practical courses made by people who love what they do." },
  { number: "02", title: "Learn at your pace", text: "Pick up where you left off. Your learning fits around your life." },
  { number: "03", title: "Make it yours", text: "Build momentum, track progress, and turn new skills into real work." }
];

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/courses")
      .then(({ data }) => setCourses(data.slice(0, 3)))
      .catch((requestError) => setError(getErrorMessage(requestError)));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> A little learning goes a long way</div>
          <h1>Make room for<br /><span>what’s next.</span></h1>
          <p>Good things happen when you stay curious. Find a course, pick up a new skill, and make your next move feel possible.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/courses">Explore courses <ArrowRight size={17} /></Link><a className="text-link" href="#how-it-works">How it works <ArrowDownRight size={16} /></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>Small steps. Big shifts.</strong><span>Learn something new today.</span></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-sticker"><Sparkles size={16} /> YOUR NEXT CHAPTER</div>
          <div className="hero-note"><span className="note-kicker">A note to self</span><strong>Keep being<br />a beginner.</strong><span className="note-scribble">you’re doing great ↗</span></div>
          <div className="hero-floating floating-top"><Compass size={17} /> Curiosity looks good on you</div>
          <div className="hero-floating floating-bottom"><span className="floating-check"><Check size={14} /></span> One lesson at a time</div>
          <span className="hero-sun">✳</span>
        </div>
      </section>

      <section className="trust-strip"><span>GOOD IDEAS START WITH</span><strong>curiosity</strong><i /> <strong>practice</strong><i /> <strong>showing up</strong><i /> <strong>you</strong></section>

      <section className="section-wrap featured-section">
        <div className="section-heading"><div><span className="section-kicker">A GOOD PLACE TO BEGIN</span><h2>Popular right now<span className="heading-period">.</span></h2><p>Thoughtful courses to get your ideas moving.</p></div><Link className="text-link" to="/courses">See all courses <ArrowRight size={16} /></Link></div>
        <Notice>{error}</Notice>
        {courses.length ? <div className="course-grid">{courses.map((course, index) => <CourseCard key={course._id} course={course} index={index} />)}</div> : !error && <div className="empty-featured">New courses are on the way. Check back soon.</div>}
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-wrap how-inner">
          <div className="how-intro"><span className="section-kicker">NO BIG PLAN REQUIRED</span><h2>Start where<br />you are<span className="heading-period">.</span></h2><p>You don’t need it all figured out. Just a little curiosity and somewhere to begin.</p><Link className="text-link" to="/register">Make your free account <ArrowRight size={16} /></Link></div>
          <div className="steps-list">{steps.map((step) => <div className="step-row" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowRight size={18} /></div>)}</div>
        </div>
      </section>

      <section className="closing-cta"><div className="cta-star">✳</div><span className="section-kicker">A GOOD DAY TO START IS TODAY</span><h2>What are you<br />curious about?</h2><Link className="button button-light" to="/courses">Find your first course <ArrowRight size={17} /></Link><span className="cta-annotation">no pressure, just possibility</span></section>
    </>
  );
}
