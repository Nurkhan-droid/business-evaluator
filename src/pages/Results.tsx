import { useLocation, Link, useNavigate } from 'react-router-dom'
import type { EvaluatorState, EvaluationResults } from '../types'

function computeResults(s: EvaluatorState): EvaluationResults {
    const c = s.criteria
    const f = s.financials
    const p = s.preferences

    // Weighted dimension scores (0-10)
    const market = (c.marketSize * 0.5 + c.marketGrowth * 0.5)
    const product = (c.customerPain * 0.4 + c.differentiation * 0.35 + c.pricingPower * 0.25)
    const team = (c.teamStrength * 0.5 + c.executionCapability * 0.5)
    const finance = (c.costStructure * 0.5 + c.fundingAvailability * 0.5)
    const competition = (c.competitionIntensity * 0.5 + c.distributionChannels * 0.5)
    const risks = (c.regulatoryRisk * 0.5 + c.operationalRisk * 0.5)

    // Risk tolerance modifier
    const riskMod = p.riskTolerance === 'high' ? 1.05 : p.riskTolerance === 'low' ? 0.95 : 1

    const rawScore = (market * 0.2 + product * 0.2 + team * 0.15 + finance * 0.15 + competition * 0.15 + risks * 0.15)
    const successRate = Math.min(95, Math.max(5, Math.round(rawScore * 10 * riskMod)))

    const confidence: 'low' | 'medium' | 'high' = successRate < 40 ? 'low' : successRate < 70 ? 'medium' : 'high'

    // Strengths & risks
    const dims = [
        { name: 'Market Opportunity', score: market },
        { name: 'Product–Market Fit', score: product },
        { name: 'Team Capability', score: team },
        { name: 'Financial Health', score: finance },
        { name: 'Competitive Position', score: competition },
        { name: 'Risk Profile', score: risks },
    ].sort((a, b) => b.score - a.score)
    const topStrengths = dims.slice(0, 2).map(d => d.name)
    const topRisks = dims.slice(-2).map(d => d.name)

    // Financials
    const marginPerUnit = f.pricePerUnit - f.unitCostCogs
    const grossProfitMonthly = marginPerUnit * f.expectedMonthlySales
    const netMonthlyProfit = grossProfitMonthly - f.monthlyFixedCosts
    const breakEvenUnits = f.monthlyFixedCosts / Math.max(1, marginPerUnit)
    const breakEvenRevenue = breakEvenUnits * f.pricePerUnit
    const growthDecimal = f.growthRateMonthly / 100

    let cumulative = -f.initialInvestment
    let breakEvenMonth = p.timeHorizon
    const projections = Array.from({ length: p.timeHorizon }, (_, i) => {
        const sales = f.expectedMonthlySales * Math.pow(1 + growthDecimal, i)
        const profit = sales * marginPerUnit - f.monthlyFixedCosts
        cumulative += profit
        if (cumulative >= 0 && breakEvenMonth === p.timeHorizon) breakEvenMonth = i + 1
        return { month: i + 1, profit: Math.round(profit), cumulative: Math.round(cumulative) }
    })

    const finalRevenue = projections[projections.length - 1].cumulative + f.initialInvestment
    const roi = Math.round((finalRevenue / Math.max(1, f.initialInvestment)) * 100)
    const paybackMonths = netMonthlyProfit > 0 ? Math.ceil(f.initialInvestment / netMonthlyProfit) : 999

    const sensitivity = [
        { scenario: 'Optimistic (+20% sales)', roi: Math.round(roi * 1.2), breakEvenMonth: Math.max(1, breakEvenMonth - 2) },
        { scenario: 'Base Case', roi, breakEvenMonth },
        { scenario: 'Pessimistic (-20% sales)', roi: Math.round(roi * 0.8), breakEvenMonth: Math.min(p.timeHorizon, breakEvenMonth + 3) },
    ]

    const roadmap = [
        {
            title: 'Phase 1 — Validate', period: 'Months 1–2',
            items: ['Customer discovery interviews', 'Build MVP or prototype', 'Define core KPIs'],
        },
        {
            title: 'Phase 2 — Launch', period: 'Months 3–' + Math.round(p.timeHorizon / 4),
            items: ['Launch to early adopters', 'Establish distribution channel', 'Iterate based on feedback'],
        },
        {
            title: 'Phase 3 — Scale', period: 'Months ' + Math.round(p.timeHorizon / 4) + '–' + p.timeHorizon,
            items: ['Scale marketing spend', 'Hire key team members', 'Optimize cost structure'],
        },
    ]

    return {
        successRate, breakdown: {
            market: Math.round(market * 10),
            product: Math.round(product * 10),
            team: Math.round(team * 10),
            finance: Math.round(finance * 10),
            competition: Math.round(competition * 10),
            risks: Math.round(risks * 10),
        },
        confidence, topStrengths, topRisks,
        roi, breakEvenMonth, breakEvenRevenue: Math.round(breakEvenRevenue),
        paybackMonths, monthlyProjections: projections, sensitivity, roadmap,
    }
}

function ScoreRing({ score }: { score: number }) {
    const color = score < 40 ? '#ef4444' : score < 65 ? '#f59e0b' : '#0f766e'
    const r = 54; const circ = 2 * Math.PI * r
    const dash = (score / 100) * circ
    return (
        <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto' }}>
            <svg width="140" height="140" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r={r} fill="none" stroke="var(--border)" strokeWidth="12" />
                <circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="12"
                    strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
                    transform="rotate(-90 70 70)" style={{ transition: 'stroke-dasharray .8s ease' }} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, color, lineHeight: 1 }}>{score}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/ 100</span>
            </div>
        </div>
    )
}

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{label}</span>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{value}%</span>
            </div>
            <div style={{ height: 8, background: 'var(--border)', borderRadius: 99 }}>
                <div style={{ height: '100%', width: `${value}%`, background: color, borderRadius: 99, transition: 'width .7s ease' }} />
            </div>
        </div>
    )
}

const dimColors: Record<string, string> = {
    market: '#0f766e', product: '#14b8a6', team: '#0284c7', finance: '#7c3aed', competition: '#d97706', risks: '#dc2626',
}

export default function Results() {
    const location = useLocation()
    const navigate = useNavigate()
    const evalState: EvaluatorState | undefined = location.state?.evaluatorState

    if (!evalState) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h2>No evaluation found</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Please complete the evaluator form first.</p>
                <Link to="/evaluator" className="btn btn-primary">Start Evaluation →</Link>
            </div>
        )
    }

    const r = computeResults(evalState)
    const f = evalState.financials
    const sym = f.currency === 'KZT' ? '₸' : '$'
    const label = (n: number) => `${sym}${n.toLocaleString()}`
    const confidenceColor = r.confidence === 'high' ? '#0f766e' : r.confidence === 'medium' ? '#d97706' : '#ef4444'

    return (
        <div style={{ padding: '3rem 0' }}>
            <div className="container" style={{ maxWidth: 860 }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                        {evalState.basics.businessName || 'Your Business'} — Evaluation Report
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>{evalState.basics.industry} · {evalState.basics.targetCountry}</p>
                </div>

                {/* Score + Confidence */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <h2 style={{ marginTop: 0, fontWeight: 700, marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-muted)' }}>SUCCESS SCORE</h2>
                        <ScoreRing score={r.successRate} />
                        <p style={{ marginTop: '1rem', marginBottom: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            {r.successRate >= 70 ? '🟢 Strong viability' : r.successRate >= 45 ? '🟡 Moderate viability' : '🔴 Needs improvement'}
                        </p>
                    </div>
                    <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', justifyContent: 'center' }}>
                        <div>
                            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4 }}>Confidence</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: confidenceColor, textTransform: 'capitalize' }}>{r.confidence}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4 }}>Projected ROI</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: r.roi > 0 ? 'var(--accent)' : '#ef4444' }}>{r.roi}%</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4 }}>Break-even</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>Month {r.breakEvenMonth}</div>
                        </div>
                    </div>
                </div>

                {/* Breakdown */}
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.25rem' }}>Score Breakdown</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                        {Object.entries(r.breakdown).map(([key, val]) => (
                            <Bar key={key} label={key.charAt(0).toUpperCase() + key.slice(1)} value={val} color={dimColors[key] || 'var(--accent)'} />
                        ))}
                    </div>
                </div>

                {/* Strengths & Risks */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div className="card">
                        <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1rem' }}>💪 Top Strengths</h2>
                        <ul style={{ paddingLeft: '1.25rem', margin: 0, color: 'var(--text-muted)', lineHeight: 2 }}>
                            {r.topStrengths.map(s => <li key={s}>{s}</li>)}
                        </ul>
                    </div>
                    <div className="card">
                        <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1rem' }}>⚠️ Key Risks</h2>
                        <ul style={{ paddingLeft: '1.25rem', margin: 0, color: 'var(--text-muted)', lineHeight: 2 }}>
                            {r.topRisks.map(s => <li key={s}>{s}</li>)}
                        </ul>
                    </div>
                </div>

                {/* Financial Summary */}
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.25rem' }}>📊 Financial Summary</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.25rem' }}>
                        {[
                            ['Initial Investment', label(f.initialInvestment)],
                            ['Monthly Fixed Cost', label(f.monthlyFixedCosts)],
                            ['Break-even Revenue', label(r.breakEvenRevenue)],
                            ['Break-even Month', `Month ${r.breakEvenMonth}`],
                            ['Payback Period', r.paybackMonths >= 999 ? 'N/A' : `${r.paybackMonths} months`],
                            ['Projected ROI', `${r.roi}%`],
                        ].map(([label, value]) => (
                            <div key={label as string} style={{ background: 'var(--bg-subtle)', padding: '1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.4rem' }}>{label}</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Projections Table */}
                <div className="card" style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>
                    <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.25rem' }}>📈 Monthly Projections ({evalState.preferences.timeHorizon} months)</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                        <thead>
                            <tr style={{ background: 'var(--bg-subtle)' }}>
                                {['Month', 'Net Profit', 'Cumulative'].map(h => (
                                    <th key={h} style={{ padding: '0.6rem 0.75rem', textAlign: 'left', fontWeight: 700, borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {r.monthlyProjections.map(row => (
                                <tr key={row.month} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '0.55rem 0.75rem', fontFamily: 'var(--font-mono)' }}>Month {row.month}</td>
                                    <td style={{ padding: '0.55rem 0.75rem', fontFamily: 'var(--font-mono)', color: row.profit >= 0 ? 'var(--accent)' : '#ef4444' }}>{label(row.profit)}</td>
                                    <td style={{ padding: '0.55rem 0.75rem', fontFamily: 'var(--font-mono)', color: row.cumulative >= 0 ? 'var(--accent)' : '#ef4444', fontWeight: 600 }}>{label(row.cumulative)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Sensitivity */}
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.25rem' }}>🔍 Sensitivity Analysis</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                        {r.sensitivity.map(sc => (
                            <div key={sc.scenario} style={{ background: sc.scenario.includes('Base') ? 'var(--accent-light)' : 'var(--bg-subtle)', padding: '1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{sc.scenario}</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: sc.roi > 0 ? 'var(--accent)' : '#ef4444' }}>{sc.roi}% ROI</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>BE: Month {sc.breakEvenMonth}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Roadmap */}
                <div className="card" style={{ marginBottom: '2.5rem' }}>
                    <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.25rem' }}>🗺️ Strategic Roadmap</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {r.roadmap.map((phase, i) => (
                            <div key={phase.title} style={{ padding: '1rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', borderTop: `3px solid ${Object.values(dimColors)[i % 6]}` }}>
                                <div style={{ fontWeight: 800, marginBottom: '0.15rem' }}>{phase.title}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>{phase.period}</div>
                                <ul style={{ paddingLeft: '1.1rem', margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.8 }}>
                                    {phase.items.map(item => <li key={item}>{item}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button onClick={() => navigate('/evaluator')} className="btn btn-secondary">← Re-evaluate</button>
                    <button onClick={() => window.print()} className="btn btn-primary">🖨️ Print / Save PDF</button>
                </div>
            </div>
        </div>
    )
}
