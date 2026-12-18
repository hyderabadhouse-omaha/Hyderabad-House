import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'

export default function NotFound() {
  return (
    <main className="not-found">
      <SEO title="Page Not Found" description="This page doesn't exist." path="/404" noIndex />
      <PageHero
        title="Page Not Found"
        subtitle="The page you're looking for has moved or doesn't exist. Let's get you back to the biryani."
      />
      <section className="section" style={{ padding: '64px 0', textAlign: 'center' }}>
        <div className="container" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/menu" className="btn btn-outline">View Menu</Link>
        </div>
      </section>
    </main>
  )
}
