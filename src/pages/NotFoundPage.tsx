import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="section page-section page-fade" aria-labelledby="not-found-heading">
      <div className="container">
        <div className="not-found-inner">
          <p className="section-index">ERROR 404</p>
          <h1 className="section-title not-found-title" id="not-found-heading">
            Page Not Found
          </h1>
          <p className="not-found-desc">
            The page you requested could not be found. It may have been moved or the address may be incorrect.
          </p>
          <div className="hero-actions">
            <Link to="/" className="btn btn-primary">
              Return Home
            </Link>
            <Link to="/practice" className="btn btn-outline">
              Areas of Practice
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Chamber
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
