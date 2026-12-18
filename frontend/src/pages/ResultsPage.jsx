import { useEffect, useState, useCallback } from "react";
import { resultAPI, courseAPI, userAPI } from "../api/services";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";
import { useAuth } from "../context/AuthContext";

const emptyForm = { student: "", course: "", semester: 1, marksObtained: "", grade: "A", remarks: "" };

const gradeColors = {
  "A+": "text-emerald-600",
  A: "text-emerald-600",
  "B+": "text-navy-600",
  B: "text-navy-600",
  "C+": "text-gold-600",
  C: "text-gold-600",
  D: "text-orange-600",
  F: "text-red-600",
};

const ResultsPage = () => {
  const { user } = useAuth();
  const canUpload = user?.role === "admin" || user?.role === "faculty";

  const [results, setResults] = useState([]);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchResults = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await resultAPI.getAll({ page, limit: 8, semester: semesterFilter || undefined });
      setResults(data.data);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load results");
    } finally {
      setLoading(false);
    }
  }, [page, semesterFilter]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  useEffect(() => {
    if (!canUpload) return;
    const loadFormData = async () => {
      try {
        const [courseRes, userRes] = await Promise.all([
          courseAPI.getAll({ limit: 50 }),
          userAPI.getAll({ role: "student", limit: 50 }),
        ]);
        setCourses(courseRes.data.data);
        setStudents(userRes.data.data);
      } catch {
        // silently ignore - form dropdowns will just be empty
      }
    };
    loadFormData();
  }, [canUpload]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "semester" || name === "marksObtained" ? value : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await resultAPI.create({ ...form, semester: Number(form.semester), marksObtained: Number(form.marksObtained) });
      setSuccess("Result uploaded successfully");
      setForm(emptyForm);
      setShowForm(false);
      fetchResults();
    } catch (err) {
      const message = err.response?.data?.errors
        ? err.response.data.errors.map((e2) => e2.message).join(", ")
        : err.response?.data?.message || "Failed to upload result";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this result entry?")) return;
    try {
      await resultAPI.remove(id);
      setSuccess("Result deleted successfully");
      fetchResults();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete result");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-eyebrow">Academic records</p>
          <h1 className="mt-1 text-3xl font-semibold text-navy-800">
            {canUpload ? "Student results" : "Your results"}
          </h1>
        </div>
        {canUpload && <button onClick={() => setShowForm((v) => !v)} className="btn-primary">+ Upload result</button>}
      </div>

      <div className="mt-6">
        <select value={semesterFilter} onChange={(e) => { setSemesterFilter(e.target.value); setPage(1); }} className="input-field max-w-[10rem]">
          <option value="">All semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => <option key={s} value={s}>Semester {s}</option>)}
        </select>
      </div>

      {error && <div className="mt-4"><Alert type="error" message={error} onClose={() => setError("")} /></div>}
      {success && <div className="mt-4"><Alert type="success" message={success} onClose={() => setSuccess("")} /></div>}

      {showForm && canUpload && (
        <form onSubmit={handleSubmit} className="card mt-6 space-y-4 p-6">
          <h2 className="text-lg font-semibold text-navy-800">Upload a result</h2>
          <div className="grid grid-cols-2 gap-3">
            <select name="student" value={form.student} onChange={handleFormChange} className="input-field" required>
              <option value="">Select student</option>
              {students.map((s) => <option key={s._id} value={s._id}>{s.name} ({s.rollNumber || s.email})</option>)}
            </select>
            <select name="course" value={form.course} onChange={handleFormChange} className="input-field" required>
              <option value="">Select course</option>
              {courses.map((c) => <option key={c._id} value={c._id}>{c.courseCode} - {c.title}</option>)}
            </select>
            <select name="semester" value={form.semester} onChange={handleFormChange} className="input-field">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => <option key={s} value={s}>Semester {s}</option>)}
            </select>
            <input type="number" min="0" max="100" name="marksObtained" value={form.marksObtained} onChange={handleFormChange} placeholder="Marks (0-100)" className="input-field" required />
            <select name="grade" value={form.grade} onChange={handleFormChange} className="input-field">
              {["A+", "A", "B+", "B", "C+", "C", "D", "F"].map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <input name="remarks" value={form.remarks} onChange={handleFormChange} placeholder="Remarks (optional)" className="input-field" />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={submitting} className="btn-primary">{submitting ? "Uploading..." : "Upload result"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading results" />
        ) : results.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-muted">No results have been uploaded yet.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-lg border border-navy-100">
              <table className="min-w-full divide-y divide-navy-100 bg-white text-sm">
                <thead className="bg-navy-50 text-left text-xs uppercase tracking-wide text-muted">
                  <tr>
                    {canUpload && <th className="px-4 py-3">Student</th>}
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Sem</th>
                    <th className="px-4 py-3">Marks</th>
                    <th className="px-4 py-3">Grade</th>
                    <th className="px-4 py-3">Remarks</th>
                    {canUpload && <th className="px-4 py-3">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {results.map((r) => (
                    <tr key={r._id}>
                      {canUpload && <td className="px-4 py-3">{r.student?.name}</td>}
                      <td className="px-4 py-3 font-medium text-navy-800">{r.course?.courseCode} - {r.course?.title}</td>
                      <td className="px-4 py-3">{r.semester}</td>
                      <td className="px-4 py-3">{r.marksObtained}/100</td>
                      <td className={`px-4 py-3 font-semibold ${gradeColors[r.grade]}`}>{r.grade}</td>
                      <td className="px-4 py-3 text-muted">{r.remarks || "—"}</td>
                      {canUpload && (
                        <td className="px-4 py-3">
                          <button onClick={() => handleDelete(r._id)} className="text-red-600 hover:underline">Delete</button>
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

export default ResultsPage;
