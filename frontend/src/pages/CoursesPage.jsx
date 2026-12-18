import { useEffect, useState, useCallback } from "react";
import { courseAPI } from "../api/services";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";

const emptyForm = { courseCode: "", title: "", department: "", semester: 1, credits: 3, instructor: "", schedule: "", description: "" };

const CoursesPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await courseAPI.getAll({
        page,
        limit: 8,
        search: search || undefined,
        semester: semesterFilter || undefined,
      });
      setCourses(data.data);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  }, [page, search, semesterFilter]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const openCreateForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (course) => {
    setForm({ ...course });
    setEditingId(course._id);
    setShowForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "semester" || name === "credits" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      if (editingId) {
        await courseAPI.update(editingId, form);
        setSuccess("Course updated successfully");
      } else {
        await courseAPI.create(form);
        setSuccess("Course created successfully");
      }
      setShowForm(false);
      fetchCourses();
    } catch (err) {
      const message = err.response?.data?.errors
        ? err.response.data.errors.map((e2) => e2.message).join(", ")
        : err.response?.data?.message || "Failed to save course";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course? This cannot be undone.")) return;
    try {
      await courseAPI.remove(id);
      setSuccess("Course deleted successfully");
      fetchCourses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete course");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-eyebrow">Academics</p>
          <h1 className="mt-1 text-3xl font-semibold text-navy-800">Course catalog</h1>
        </div>
        {isAdmin && <button onClick={openCreateForm} className="btn-primary">+ Add course</button>}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search by code or title..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="input-field max-w-xs"
        />
        <select
          value={semesterFilter}
          onChange={(e) => { setSemesterFilter(e.target.value); setPage(1); }}
          className="input-field max-w-[10rem]"
        >
          <option value="">All semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>
      </div>

      {error && <div className="mt-4"><Alert type="error" message={error} onClose={() => setError("")} /></div>}
      {success && <div className="mt-4"><Alert type="success" message={success} onClose={() => setSuccess("")} /></div>}

      {showForm && isAdmin && (
        <form onSubmit={handleSubmit} className="card mt-6 space-y-4 p-6">
          <h2 className="text-lg font-semibold text-navy-800">{editingId ? "Edit course" : "New course"}</h2>
          <div className="grid grid-cols-2 gap-3">
            <input name="courseCode" value={form.courseCode} onChange={handleFormChange} placeholder="Course code (e.g. CSE301)" className="input-field" required />
            <input name="title" value={form.title} onChange={handleFormChange} placeholder="Course title" className="input-field" required />
            <input name="department" value={form.department} onChange={handleFormChange} placeholder="Department" className="input-field" required />
            <input name="instructor" value={form.instructor} onChange={handleFormChange} placeholder="Instructor" className="input-field" />
            <select name="semester" value={form.semester} onChange={handleFormChange} className="input-field">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => <option key={s} value={s}>Semester {s}</option>)}
            </select>
            <input type="number" name="credits" min="1" max="10" value={form.credits} onChange={handleFormChange} placeholder="Credits" className="input-field" />
            <input name="schedule" value={form.schedule} onChange={handleFormChange} placeholder="Schedule (e.g. Mon/Wed 10-11:30 AM)" className="input-field col-span-2" />
            <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Description" rows={3} className="input-field col-span-2" />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={submitting} className="btn-primary">{submitting ? "Saving..." : "Save course"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading courses" />
        ) : courses.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-muted">No courses match your search.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-lg border border-navy-100">
              <table className="min-w-full divide-y divide-navy-100 bg-white text-sm">
                <thead className="bg-navy-50 text-left text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3">Code</th>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Sem</th>
                    <th className="px-4 py-3">Credits</th>
                    <th className="px-4 py-3">Instructor</th>
                    {isAdmin && <th className="px-4 py-3">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {courses.map((c) => (
                    <tr key={c._id}>
                      <td className="px-4 py-3 font-mono text-xs">{c.courseCode}</td>
                      <td className="px-4 py-3 font-medium text-navy-800">{c.title}</td>
                      <td className="px-4 py-3">{c.department}</td>
                      <td className="px-4 py-3">{c.semester}</td>
                      <td className="px-4 py-3">{c.credits}</td>
                      <td className="px-4 py-3">{c.instructor}</td>
                      {isAdmin && (
                        <td className="flex gap-2 px-4 py-3">
                          <button onClick={() => openEditForm(c)} className="text-navy-700 hover:underline">Edit</button>
                          <button onClick={() => handleDelete(c._id)} className="text-red-600 hover:underline">Delete</button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
