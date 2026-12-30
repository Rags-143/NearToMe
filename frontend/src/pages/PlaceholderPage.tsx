import { Link } from 'react-router-dom'

interface PlaceholderPageProps {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="section inner-page">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Coming later</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <Link to="/" className="btn btn--primary">
          Back to Home
        </Link>
      </div>
    </section>
  )
}
