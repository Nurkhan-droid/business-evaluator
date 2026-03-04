import { Link } from 'react-router-dom'

const plans = [
    {
        name: 'Free',
        price: '$0',
        period: 'forever',
        highlight: false,
        features: [
            'Full business evaluation',
            'Success score & breakdown',
            'Financial projections',
            '3 sensitivity scenarios',
            'Strategic roadmap',
            'PDF export (coming soon)',
        ],
        cta: 'Get Started Free',
        ctaLink: '/evaluator',
    },
    {
        name: 'Pro',
        price: '$19',
        period: 'per month',
        highlight: true,
        features: [
            'Everything in Free',
            'Save & compare evaluations',
            'AI-powered recommendations',
            'Investor-ready PDF report',
            'Competitor benchmarking',
            'Priority support',
        ],
        cta: 'Coming Soon',
        ctaLink: '/contact',
    },
]

export default function Pricing() {
    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Simple, Transparent Pricing</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                        Start for free. Upgrade when you need more.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: 720, margin: '0 auto' }}>
                    {plans.map(p => (
                        <div key={p.name} className={`card ${p.highlight ? 'card-highlight' : ''}`} style={{
                            position: 'relative',
                            padding: '2rem',
                            border: p.highlight ? '2px solid var(--accent)' : undefined,
                        }}>
                            {p.highlight && (
                                <div style={{
                                    position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                                    background: 'var(--accent)', color: 'white', fontSize: '0.75rem', fontWeight: 700,
                                    padding: '0.25rem 1rem', borderRadius: 999, letterSpacing: '0.05em',
                                    textTransform: 'uppercase', whiteSpace: 'nowrap',
                                }}>Most Popular</div>
                            )}
                            <h2 style={{ margin: '0 0 0.25rem', fontWeight: 800 }}>{p.name}</h2>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '1.75rem' }}>
                                <span style={{ fontSize: '2.75rem', fontWeight: 800, color: p.highlight ? 'var(--accent)' : 'var(--text)' }}>{p.price}</span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>/ {p.period}</span>
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {p.features.map(f => (
                                    <li key={f} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1.1rem' }}>✓</span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <Link to={p.ctaLink} className={`btn ${p.highlight ? 'btn-secondary' : 'btn-primary'}`} style={{ width: '100%', justifyContent: 'center' }}>
                                {p.cta}
                            </Link>
                        </div>
                    ))}
                </div>

                <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2.5rem', fontSize: '0.9rem' }}>
                    No credit card required for the free plan. Pro features are in development.
                </p>
            </div>
        </div>
    )
}
