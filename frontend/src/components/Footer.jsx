const Footer = () => {
  return (
    <footer className="border-t border-navy-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Greenfield College. All rights reserved.</p>
          <p className="font-mono text-xs">Student Portal &middot; Notices &middot; Courses &middot; Results</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
