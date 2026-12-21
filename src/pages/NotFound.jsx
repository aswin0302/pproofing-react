import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow flow">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for doesn&rsquo;t exist or has moved.</p>
        <Link to="/" className="btn btn--primary">
          Back to home
        </Link>
      </div>
    </section>
  )
}

export default NotFound
