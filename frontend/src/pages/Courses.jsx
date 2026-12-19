import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import Notice from "../components/Notice";
import api, { getErrorMessage } from "../services/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All courses");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/courses")
      .then(({ data }) => { setCourses(data); setError(""); })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All courses", ...new Set(courses.map((course) => course.category))];
  const query = search.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = !query || `${course.title} ${course.description}`.toLowerCase().includes(query);
    const matchesCategory = category === "All courses" || course.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="catalog-page">
      <div className="catalog-heading">
        <span className="section-kicker">THE COURSE LIBRARY</span>
        <h1>Find your next<br /><span>good thing.</span></h1>
        <p>Explore a growing collection of courses made for curious people.</p>
      </div>
      <div className="catalog-tools">
        <label className="search-box"><Search size={19} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a topic, skill, or idea…" /><kbd>↵</kbd></label>
        <label className="category-select"><SlidersHorizontal size={17} /><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="catalog-results"><span>{loading ? "Finding your courses…" : `${filteredCourses.length} ${filteredCourses.length === 1 ? "course" : "courses"} to explore`}</span><span>LEARN A LITTLE, OFTEN <i>✳</i></span></div>
      <Notice>{error}</Notice>
      {!loading && filteredCourses.length > 0 && <div className="course-grid">{filteredCourses.map((course, index) => <CourseCard key={course._id} course={course} index={index} />)}</div>}
      {!loading && !error && filteredCourses.length === 0 && <div className="empty-state"><span>⌕</span><h2>No courses found yet.</h2><p>Try a different search, or check back when new courses land.</p></div>}
    </main>
  );
}
