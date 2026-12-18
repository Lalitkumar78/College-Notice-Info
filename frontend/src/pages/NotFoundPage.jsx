import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl font-semibold text-navy-700">404</p>
      <h1 className="mt-3 text-xl font-semibold text-navy-800">Page not found</h1>
      <p className="mt-2 text-muted">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary mt-6">Return home</Link>
    </div>
  );
};

export default NotFoundPage;
