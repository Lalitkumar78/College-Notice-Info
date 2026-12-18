import { useEffect, useState, useCallback } from "react";
import { userAPI } from "../api/services";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";

const emptyForm = { name: "", email: "", password: "", role: "student", department: "", rollNumber: "" };

const AdminPanelPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await userAPI.getAll({ page, limit: 8, search: search || undefined, role: roleFilter || undefined });
      setUsers(data.data);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [page, search, roleFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleFormChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await userAPI.create(form);
      setSuccess(`${form.role} account created successfully`);
      setForm(emptyForm);
      setShowForm(false);
      fetchUsers();
    } catch (err) {
      const message = err.response?.data?.errors
        ? err.response.data.errors.map((e2) => e2.message).join(", ")
        : err.response?.data?.message || "Failed to create user";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user account? This cannot be undone.")) return;
    try {
      await userAPI.remove(id);
      setSuccess("User deleted successfully");
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  };

  const handleToggleActive = async (u) => {
    try {
      await userAPI.update(u._id, { isActive: !u.isActive });
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update user");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="label-eyebrow">Administration</p>
          <h1 className="mt-1 text-3xl font-semibold text-navy-800">Manage users</h1>
        </div>
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary">+ Add faculty / admin</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="input-field max-w-xs"
        />
        <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }} className="input-field max-w-[10rem]">
          <option value="">All roles</option>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {error && <div className="mt-4"><Alert type="error" message={error} onClose={() => setError("")} /></div>}
      {success && <div className="mt-4"><Alert type="success" message={success} onClose={() => setSuccess("")} /></div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="card mt-6 space-y-4 p-6">
          <h2 className="text-lg font-semibold text-navy-800">Create a faculty or admin account</h2>
          <div className="grid grid-cols-2 gap-3">
            <input name="name" value={form.name} onChange={handleFormChange} placeholder="Full name" className="input-field" required />
            <input name="email" type="email" value={form.email} onChange={handleFormChange} placeholder="Email" className="input-field" required />
            <input name="password" type="password" value={form.password} onChange={handleFormChange} placeholder="Temporary password" className="input-field" required />
            <select name="role" value={form.role} onChange={handleFormChange} className="input-field">
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
              <option value="student">Student</option>
            </select>
            <input name="department" value={form.department} onChange={handleFormChange} placeholder="Department" className="input-field" />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={submitting} className="btn-primary">{submitting ? "Creating..." : "Create account"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading users" />
        ) : users.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-muted">No users match your search.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-lg border border-navy-100">
              <table className="min-w-full divide-y divide-navy-100 bg-white text-sm">
                <thead className="bg-navy-50 text-left text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td className="px-4 py-3 font-medium text-navy-800">{u.name}</td>
                      <td className="px-4 py-3">{u.email}</td>
                      <td className="px-4 py-3 capitalize">{u.role}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${u.isActive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                          {u.isActive ? "Active" : "Deactivated"}
                        </span>
                      </td>
                      <td className="flex gap-3 px-4 py-3">
                        <button onClick={() => handleToggleActive(u)} className="text-navy-700 hover:underline">
                          {u.isActive ? "Deactivate" : "Activate"}
                        </button>
                        <button onClick={() => handleDelete(u._id)} className="text-red-600 hover:underline">Delete</button>
                      </td>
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

export default AdminPanelPage;
