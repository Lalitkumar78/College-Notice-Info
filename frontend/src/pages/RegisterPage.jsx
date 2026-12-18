import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/Alert";

const initialForm = { name: "", email: "", password: "", confirmPassword: "", rollNumber: "", department: "" };

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email address";
    if (form.password.length < 6) errors.password = "Password must be at least 6 characters";
    if (form.confirmPassword !== form.password) errors.confirmPassword = "Passwords do not match";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { confirmPassword, ...payload } = form;
      await register(payload);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message = err.response?.data?.errors
        ? err.response.data.errors.map((e2) => e2.message).join(", ")
        : err.response?.data?.message || "Unable to create account. Please try again.";
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="card p-8">
        <p className="label-eyebrow">Student Portal</p>
        <h1 className="mt-2 text-2xl font-semibold text-navy-800">Create your student account</h1>

        {serverError && (
          <div className="mt-4">
            <Alert type="error" message={serverError} onClose={() => setServerError("")} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy-800">Full name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Jane Doe" />
            {fieldErrors.name && <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy-800">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="input-field" placeholder="you@college.edu" />
            {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="rollNumber" className="mb-1 block text-sm font-medium text-navy-800">Roll number</label>
              <input id="rollNumber" name="rollNumber" value={form.rollNumber} onChange={handleChange} className="input-field" placeholder="CSE2026045" />
            </div>
            <div>
              <label htmlFor="department" className="mb-1 block text-sm font-medium text-navy-800">Department</label>
              <input id="department" name="department" value={form.department} onChange={handleChange} className="input-field" placeholder="Computer Science" />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-navy-800">Password</label>
            <input id="password" name="password" type="password" value={form.password} onChange={handleChange} className="input-field" placeholder="At least 6 characters" />
            {fieldErrors.password && <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1 block text-sm font-medium text-navy-800">Confirm password</label>
            <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className="input-field" />
            {fieldErrors.confirmPassword && <p className="mt-1 text-xs text-red-600">{fieldErrors.confirmPassword}</p>}
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-navy-700 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
