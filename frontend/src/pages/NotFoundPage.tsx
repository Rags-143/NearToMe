import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="section inner-page">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Page not found</p>
          <h1>This page is not available</h1>
          <p>The listing or category you opened is not in the sample catalogue.</p>
        </div>
        <Link to="/explore" className="btn btn--primary">
          Explore Services
        </Link>
      </div>
    </section>
  )
}
