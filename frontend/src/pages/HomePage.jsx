import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { noticeAPI } from "../api/services";
import NoticeCard from "../components/NoticeCard";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const { data } = await noticeAPI.getAll({ limit: 3, sort: "-createdAt" });
        setNotices(data.data);
      } catch {
        setNotices([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLatest();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-navy-100 bg-navy-800">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="label-eyebrow text-gold-300">Est. 1978 &middot; Fully Accredited</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Every notice, result, and course &mdash; one authoritative source.
          </h1>
          <p className="mt-4 max-w-xl text-navy-100">
            Greenfield College's student portal replaces scattered notice boards and group chats with a single
            place to find what matters: exam schedules, results, and campus announcements, the moment they're posted.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {!user && (
              <Link to="/register" className="btn-primary bg-gold-400 text-navy-900 hover:bg-gold-300">
                Create your account
              </Link>
            )}
            <Link to="/notices" className="btn-secondary bg-transparent text-white hover:bg-navy-700">
              Browse notices
            </Link>
          </div>
        </div>
      </section>

      {/* Latest notices */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-navy-800">Latest notices</h2>
          <Link to="/notices" className="text-sm font-medium text-navy-700 hover:underline">
            View all &rarr;
          </Link>
        </div>

        <div className="mt-6">
          {loading ? (
            <Loader label="Loading notices" />
          ) : notices.length === 0 ? (
            <p className="text-muted">No notices have been posted yet.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {notices.map((n) => (
                <NoticeCard key={n._id} notice={n} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick links */}
      <section className="border-t border-navy-100 bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          {[
            { title: "Course Catalog", desc: "Browse courses by department and semester.", to: "/courses" },
            { title: "Results", desc: "View your grades as soon as they're uploaded.", to: user ? "/results" : "/login" },
            { title: "Notices", desc: "Search and filter announcements by category.", to: "/notices" },
          ].map((item) => (
            <Link key={item.title} to={item.to} className="card p-6 transition-shadow hover:shadow-md">
              <h3 className="text-lg font-semibold text-navy-800">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
