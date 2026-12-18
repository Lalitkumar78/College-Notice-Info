import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { user } = useAuth();

  const cardsByRole = {
    student: [
      { title: "My results", desc: "View your grades by semester.", to: "/results" },
      { title: "Notices", desc: "Catch up on the latest announcements.", to: "/notices" },
      { title: "Courses", desc: "See your course catalog and schedules.", to: "/courses" },
    ],
    faculty: [
      { title: "Post a notice", desc: "Publish an announcement to students.", to: "/notices/new" },
      { title: "Upload results", desc: "Add or update student grades.", to: "/results" },
      { title: "Courses", desc: "Review the course catalog.", to: "/courses" },
    ],
    admin: [
      { title: "Admin panel", desc: "Manage users, courses, and content.", to: "/admin" },
      { title: "Post a notice", desc: "Publish a college-wide announcement.", to: "/notices/new" },
      { title: "Manage courses", desc: "Add, edit, or remove courses.", to: "/courses" },
    ],
  };

  const cards = cardsByRole[user?.role] || cardsByRole.student;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="label-eyebrow">Welcome back</p>
      <h1 className="mt-1 text-3xl font-semibold text-navy-800">Hello, {user?.name?.split(" ")[0]}</h1>
      <p className="mt-2 text-muted">
        You're signed in as <span className="font-medium text-navy-700">{user?.role}</span>. Here's where you can go next.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.title} to={c.to} className="card p-6 transition-shadow hover:shadow-md">
            <h3 className="text-lg font-semibold text-navy-800">{c.title}</h3>
            <p className="mt-1 text-sm text-muted">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
