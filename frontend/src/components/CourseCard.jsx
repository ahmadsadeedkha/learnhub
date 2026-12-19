import { ArrowUpRight, Clock3, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const palettes = ["mint", "peach", "lavender", "blue"];

export default function CourseCard({ course, index = 0 }) {
  return (
    <article className="course-card">
      <Link to={`/courses/${course._id}`} className={`course-art ${palettes[index % palettes.length]}`} aria-label={`View ${course.title}`}>
        <span className="course-category">{course.category}</span>
        <span className="course-art-icon">{["✳", "◒", "⌘", "✦"][index % 4]}</span>
        <span className="art-index">0{index + 1}</span>
      </Link>
      <div className="course-card-content">
        <div className="course-meta"><span><Clock3 size={14} /> Self-paced</span><span><UsersRound size={14} /> Open enrollment</span></div>
        <Link to={`/courses/${course._id}`} className="course-title">{course.title}<ArrowUpRight size={17} /></Link>
        <p>{course.description}</p>
        <div className="course-card-footer">
          <span className="instructor"><span className="tiny-avatar">{course.instructor?.name?.charAt(0) || "L"}</span>{course.instructor?.name || "LearnHub instructor"}</span>
          <strong>{Number(course.price) === 0 ? "Free" : `$${Number(course.price).toFixed(2)}`}</strong>
        </div>
      </div>
    </article>
  );
}
