import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { noticeAPI } from "../api/services";
import Alert from "../components/Alert";
import Loader from "../components/Loader";

const initialForm = { title: "", content: "", category: "general", priority: "normal" };

const NoticeFormPage = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditMode) return;
    const fetchNotice = async () => {
      try {
        const { data } = await noticeAPI.getById(id);
        setForm({
          title: data.data.title,
          content: data.data.content,
          category: data.data.category,
          priority: data.data.priority,
        });
      } catch (err) {
        setServerError(err.response?.data?.message || "Failed to load notice");
      } finally {
        setLoading(false);
      }
    };
    fetchNotice();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const errors = {};
    if (!form.title.trim()) errors.title = "Title is required";
    else if (form.title.length > 150) errors.title = "Title cannot exceed 150 characters";
    if (!form.content.trim()) errors.content = "Content is required";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setSuccess("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      if (isEditMode) {
        await noticeAPI.update(id, form);
        setSuccess("Notice updated successfully");
      } else {
        await noticeAPI.create(form);
        setSuccess("Notice published successfully");
      }
      setTimeout(() => navigate("/notices"), 800);
    } catch (err) {
      const message = err.response?.data?.errors
        ? err.response.data.errors.map((e2) => e2.message).join(", ")
        : err.response?.data?.message || "Failed to save notice";
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading notice" />;

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <p className="label-eyebrow">Notice board</p>
      <h1 className="mt-1 text-2xl font-semibold text-navy-800">
        {isEditMode ? "Edit notice" : "Post a new notice"}
      </h1>

      <div className="card mt-6 p-6">
        {serverError && (
          <div className="mb-4">
            <Alert type="error" message={serverError} onClose={() => setServerError("")} />
          </div>
        )}
        {success && (
          <div className="mb-4">
            <Alert type="success" message={success} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="title" className="mb-1 block text-sm font-medium text-navy-800">Title</label>
            <input id="title" name="title" value={form.title} onChange={handleChange} className="input-field" placeholder="Mid-semester exam schedule" />
            {fieldErrors.title && <p className="mt-1 text-xs text-red-600">{fieldErrors.title}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="category" className="mb-1 block text-sm font-medium text-navy-800">Category</label>
              <select id="category" name="category" value={form.category} onChange={handleChange} className="input-field">
                <option value="general">General</option>
                <option value="exam">Examination</option>
                <option value="event">Event</option>
                <option value="placement">Placement</option>
                <option value="holiday">Holiday</option>
              </select>
            </div>
            <div>
              <label htmlFor="priority" className="mb-1 block text-sm font-medium text-navy-800">Priority</label>
              <select id="priority" name="priority" value={form.priority} onChange={handleChange} className="input-field">
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="content" className="mb-1 block text-sm font-medium text-navy-800">Content</label>
            <textarea
              id="content"
              name="content"
              rows={6}
              value={form.content}
              onChange={handleChange}
              className="input-field"
              placeholder="Write the full notice content here..."
            />
            {fieldErrors.content && <p className="mt-1 text-xs text-red-600">{fieldErrors.content}</p>}
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? "Saving..." : isEditMode ? "Save changes" : "Publish notice"}
            </button>
            <button type="button" onClick={() => navigate("/notices")} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoticeFormPage;
