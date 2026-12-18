import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { noticeAPI } from "../api/services";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import { useAuth } from "../context/AuthContext";

const categoryLabels = {
  general: "General",
  exam: "Examination",
  event: "Event",
  placement: "Placement",
  holiday: "Holiday",
};

const NoticeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchNotice = async () => {
      setLoading(true);
      try {
        const { data } = await noticeAPI.getById(id);
        setNotice(data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Notice not found");
      } finally {
        setLoading(false);
      }
    };
    fetchNotice();
  }, [id]);

  const canManage =
    user && notice && (user.role === "admin" || (user.role === "faculty" && notice.postedBy?._id === user._id));

  const handleDelete = async () => {
    if (!window.confirm("Delete this notice? This action cannot be undone.")) return;
    setDeleting(true);
    try {
      await noticeAPI.remove(id);
      navigate("/notices");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete notice");
      setDeleting(false);
    }
  };

  if (loading) return <Loader label="Loading notice" />;

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <Alert type="error" message={error} />
        <Link to="/notices" className="mt-4 inline-block text-sm text-navy-700 hover:underline">&larr; Back to notices</Link>
      </div>
    );
  }

  const date = new Date(notice.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link to="/notices" className="text-sm text-navy-700 hover:underline">&larr; Back to notices</Link>

      <article className={`notice-stamp notice-stamp--${notice.category} card mt-4 p-8`}>
        <div className="flex items-center justify-between">
          <span className="label-eyebrow">{categoryLabels[notice.category]}</span>
          <span className="font-mono text-xs text-muted">{date}</span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold text-navy-800">{notice.title}</h1>
        <p className="mt-1 text-sm text-muted">Posted by {notice.postedBy?.name} ({notice.postedBy?.role})</p>
        <p className="mt-6 whitespace-pre-line leading-relaxed text-ink">{notice.content}</p>

        {canManage && (
          <div className="mt-8 flex gap-3 border-t border-navy-100 pt-6">
            <Link to={`/notices/${id}/edit`} className="btn-secondary">Edit</Link>
            <button type="button" onClick={handleDelete} disabled={deleting} className="btn-danger">
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </article>
    </div>
  );
};

export default NoticeDetailPage;
