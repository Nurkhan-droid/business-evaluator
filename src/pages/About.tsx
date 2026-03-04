import { Link } from 'react-router-dom'

const steps = [
    { n: '01', title: 'Describe Your Business', desc: 'Enter your business name, industry, stage, target market, and value proposition.' },
    { n: '02', title: 'Score Key Criteria', desc: 'Rate 13 criteria—from market size to team strength—on a 1–10 scale.' },
    { n: '03', title: 'Input Financials', desc: 'Provide your cost structure, pricing, and expected sales to model your P&L.' },
    { n: '04', title: 'Set Preferences', desc: 'Choose your risk tolerance, time horizon, and business model type.' },
    { n: '05', title: 'Get Your Report', desc: 'Receive a composite success score, breakdown, roadmap, and financial projections instantly.' },
]

export default function About() {
    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container" style={{ maxWidth: 860 }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>About Business Evaluator</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: 600 }}>
                    A free, data-driven tool that helps entrepreneurs and investors assess the viability of a business idea before committing capital or time.
                </p>

                <div className="card card-highlight" style={{ marginBottom: '3rem' }}>
                    <h2 style={{ marginTop: 0, fontWeight: 800 }}>Our Mission</h2>
                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1.05rem', lineHeight: 1.8 }}>
                        90% of startups fail — often because founders move fast without validating their assumptions. Business Evaluator brings structured, investor-grade thinking to anyone with an idea, at zero cost.
                    </p>
                </div>

                <h2 style={{ fontWeight: 800, marginBottom: '1.5rem' }}>How It Works</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
                    {steps.map(s => (
                        <div key={s.n} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                            <div style={{
                                minWidth: 48, height: 48, borderRadius: '50%',
                                background: 'var(--accent-light)', color: 'var(--accent)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: 800, fontSize: '0.8rem', fontFamily: 'var(--font-mono)',
                            }}>{s.n}</div>
                            <div>
                                <h3 style={{ margin: '0 0 0.25rem', fontWeight: 700 }}>{s.title}</h3>
                                <p style={{ margin: 0, color: 'var(--text-muted)' }}>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <h2 style={{ fontWeight: 800, marginBottom: '1rem' }}>The Scoring Model</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Your composite success score is calculated across <strong>6 dimensions</strong>: Market Opportunity, Product–Market Fit, Team Capability, Financial Health, Competitive Position, and Risk Profile. Each dimension is weighted by your stated preferences and aggregated into a single 0–100 score.
                </p>
                <p style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
                    Financial projections use a compound monthly growth model with sensitivity scenarios (optimistic, base, pessimistic) to show break-even timelines and ROI.
                </p>

                <div style={{ textAlign: 'center' }}>
                    <Link to="/evaluator" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '0.875rem 2rem' }}>
                        Start Your Evaluation →
                    </Link>
                </div>
            </div>
        </div>
    )
}
