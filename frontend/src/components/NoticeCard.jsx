import { Link } from "react-router-dom";

const categoryLabels = {
  general: "General",
  exam: "Examination",
  event: "Event",
  placement: "Placement",
  holiday: "Holiday",
};

const NoticeCard = ({ notice }) => {
  const date = new Date(notice.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      to={`/notices/${notice._id}`}
      className={`notice-stamp notice-stamp--${notice.category} card block p-5 transition-shadow hover:shadow-md`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="label-eyebrow">{categoryLabels[notice.category] || "General"}</span>
        <span className="font-mono text-xs text-muted">{date}</span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-navy-800">{notice.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted">{notice.content}</p>
      {notice.postedBy?.name && (
        <p className="mt-3 text-xs text-muted">Posted by {notice.postedBy.name}</p>
      )}
    </Link>
  );
};

export default NoticeCard;
