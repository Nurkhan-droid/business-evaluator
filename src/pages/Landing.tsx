import { Link } from 'react-router-dom'

const features = [
  { icon: '📊', title: 'Market Analysis', desc: 'Evaluate market size, growth, and competitive intensity with precision.' },
  { icon: '💰', title: 'Financial Projections', desc: 'Model ROI, break-even points, and monthly profit curves.' },
  { icon: '⚙️', title: 'Risk Assessment', desc: 'Identify operational and regulatory risks before they cost you.' },
  { icon: '🗺️', title: 'Strategic Roadmap', desc: 'Get a phased action plan tailored to your business stage.' },
  { icon: '📈', title: 'Success Score', desc: 'A composite score across market, team, finance, and execution.' },
  { icon: '🔍', title: 'Sensitivity Analysis', desc: 'Test best-case, base-case, and worst-case financial scenarios.' },
]

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
        padding: '6rem 0 5rem',
        textAlign: 'center',
      }}>
        <div className="container">
          <div style={{
            display: 'inline-block',
            background: 'var(--accent-light)',
            color: 'var(--accent)',
            fontSize: '0.8rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '0.35rem 1rem',
            borderRadius: 999,
            marginBottom: '1.5rem',
          }}>
            Data-Driven Business Intelligence
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.15, margin: '0 0 1.25rem' }}>
            Evaluate Your Business<br />
            <span style={{ color: 'var(--accent)' }}>Before You Invest</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto 2.5rem' }}>
            Answer a short questionnaire and get an instant, comprehensive viability analysis — including financials, risks, and a strategic roadmap.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/evaluator" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '0.875rem 2rem' }}>
              Start Free Evaluation →
            </Link>
            <Link to="/about" className="btn btn-secondary" style={{ fontSize: '1.05rem', padding: '0.875rem 2rem' }}>
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-subtle)', padding: '1.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem', textAlign: 'center' }}>
          {[['13', 'Scoring Criteria'], ['6', 'Success Dimensions'], ['3', 'Financial Scenarios'], ['100%', 'Free to Use']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' }}>{num}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Everything You Need to Decide Smarter
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
            A full-stack analysis engine in a single form.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {features.map(f => (
              <div key={f.title} className="card" style={{ transition: 'box-shadow .2s, transform .2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow)'; (e.currentTarget as HTMLElement).style.transform = 'none' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 style={{ margin: '0 0 0.5rem', fontWeight: 700 }}>{f.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '4rem 0', background: 'linear-gradient(135deg, var(--accent), #14b8a6)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 800, margin: '0 0 1rem' }}>Ready to Evaluate Your Idea?</h2>
          <p style={{ color: 'rgba(255,255,255,.85)', marginBottom: '2rem', fontSize: '1.05rem' }}>
            Takes about 5 minutes. No sign-up required.
          </p>
          <Link to="/evaluator" className="btn" style={{ background: 'white', color: 'var(--accent)', fontWeight: 700, fontSize: '1.05rem', padding: '0.875rem 2rem' }}>
            Get My Business Score →
          </Link>
        </div>
      </section>
    </div>
  )
}
