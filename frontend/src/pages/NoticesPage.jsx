import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { noticeAPI } from "../api/services";
import NoticeCard from "../components/NoticeCard";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";

const categories = [
  { value: "", label: "All categories" },
  { value: "general", label: "General" },
  { value: "exam", label: "Examination" },
  { value: "event", label: "Event" },
  { value: "placement", label: "Placement" },
  { value: "holiday", label: "Holiday" },
];

const NoticesPage = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const canManage = user && (user.role === "admin" || user.role === "faculty");

  const fetchNotices = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await noticeAPI.getAll({
        page,
        limit: 6,
        category: category || undefined,
        search: search || undefined,
      });
      setNotices(data.data);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load notices");
    } finally {
      setLoading(false);
    }
  }, [page, category, search]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchNotices();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-eyebrow">Announcements</p>
          <h1 className="mt-1 text-3xl font-semibold text-navy-800">Notices</h1>
        </div>
        {canManage && (
          <Link to="/notices/new" className="btn-primary">+ Post notice</Link>
        )}
      </div>

      <form onSubmit={handleSearchSubmit} className="mt-6 flex flex-wrap gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notices..."
          className="input-field max-w-xs"
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="input-field max-w-[10rem]"
        >
          {categories.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
        <button type="submit" className="btn-secondary">Search</button>
      </form>

      <div className="mt-8">
        {error && <Alert type="error" message={error} onClose={() => setError("")} />}

        {loading ? (
          <Loader label="Loading notices" />
        ) : notices.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-muted">No notices match your search. Try a different keyword or category.</p>
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {notices.map((n) => (
                <NoticeCard key={n._id} notice={n} />
              ))}
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
};

export default NoticesPage;
