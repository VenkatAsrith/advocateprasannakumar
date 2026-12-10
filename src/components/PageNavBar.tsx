import { Link } from 'react-router-dom';

interface PageNavBarProps {
  prev?: { label: string; path: string };
  next?: { label: string; path: string };
}

export function PageNavBar({ prev, next }: PageNavBarProps) {
  return (
    <div className="page-next-bar">
      <div>
        {prev && (
          <Link to={prev.path} className="btn btn-outline btn-sm">
            &larr; {prev.label}
          </Link>
        )}
      </div>
      <div>
        {next && (
          <Link to={next.path} className="btn btn-primary btn-sm">
            {next.label} &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}
