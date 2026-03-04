import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type {
    EvaluatorState, BusinessBasics, CriteriaScores, FinancialInputs, Preferences,
} from '../types'

const STEPS = ['Business Basics', 'Criteria Scores', 'Financials', 'Preferences']

const defaultState: EvaluatorState = {
    step: 0,
    basics: {
        businessName: '', industry: '', targetCountry: '', stage: 'idea',
        problemStatement: '', customerSegment: '', uniqueValueProposition: '',
    },
    criteria: {
        marketSize: 5, marketGrowth: 5, customerPain: 5, competitionIntensity: 5,
        differentiation: 5, pricingPower: 5, distributionChannels: 5, teamStrength: 5,
        executionCapability: 5, costStructure: 5, fundingAvailability: 5,
        regulatoryRisk: 5, operationalRisk: 5,
    },
    financials: {
        currency: 'USD', initialInvestment: 50000, monthlyFixedCosts: 5000,
        unitCostCogs: 20, pricePerUnit: 60, expectedMonthlySales: 200,
        growthRateMonthly: 5,
    },
    preferences: { riskTolerance: 'medium', timeHorizon: 12, businessModel: 'b2c' },
}

const criteriaLabels: Record<keyof CriteriaScores, string> = {
    marketSize: 'Market Size',
    marketGrowth: 'Market Growth',
    customerPain: 'Customer Pain',
    competitionIntensity: 'Competition Intensity',
    differentiation: 'Differentiation',
    pricingPower: 'Pricing Power',
    distributionChannels: 'Distribution Channels',
    teamStrength: 'Team Strength',
    executionCapability: 'Execution Capability',
    costStructure: 'Cost Structure',
    fundingAvailability: 'Funding Availability',
    regulatoryRisk: 'Regulatory Risk',
    operationalRisk: 'Operational Risk',
}

const criteriaHelp: Record<keyof CriteriaScores, string> = {
    marketSize: 'How large is the target market?',
    marketGrowth: 'How fast is the market growing?',
    customerPain: 'How acute is the problem you solve?',
    competitionIntensity: 'How fierce is existing competition? (1=intense, 10=little)',
    differentiation: 'How unique is your offering?',
    pricingPower: 'Can you charge premium prices?',
    distributionChannels: 'How accessible are your sales channels?',
    teamStrength: 'How experienced is the founding team?',
    executionCapability: 'How capable is your team of executing?',
    costStructure: 'How lean/efficient is your cost model?',
    fundingAvailability: 'How accessible is capital for this?',
    regulatoryRisk: 'How safe from regulation is this business? (1=risky, 10=safe)',
    operationalRisk: 'How operationally stable is the business? (1=risky, 10=stable)',
}

function Slider({ label, help, value, onChange }: { label: string; help: string; value: number; onChange: (v: number) => void }) {
    const pct = ((value - 1) / 9) * 100
    const color = value < 4 ? '#ef4444' : value < 7 ? '#f59e0b' : '#0f766e'
    return (
        <div style={{ padding: '0.875rem 1rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.95rem' }}>{label}</label>
                <span style={{ fontWeight: 800, color, fontFamily: 'var(--font-mono)', minWidth: 24, textAlign: 'right' }}>{value}</span>
            </div>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>{help}</p>
            <input
                type="range" min={1} max={10} value={value}
                onChange={e => onChange(Number(e.target.value))}
                style={{ width: '100%', accentColor: color, cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                <span>1 Low</span><span>10 High</span>
            </div>
        </div>
    )
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontWeight: 600, fontSize: '0.95rem' }}>{label}</label>
            {children}
        </div>
    )
}

const inp: React.CSSProperties = {
    padding: '0.7rem 1rem', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', background: 'var(--bg-subtle)', fontSize: '1rem', width: '100%',
}

export default function Evaluator() {
    const [state, setState] = useState<EvaluatorState>(defaultState)
    const navigate = useNavigate()

    const step = state.step
    const setBasics = (b: Partial<BusinessBasics>) => setState(s => ({ ...s, basics: { ...s.basics, ...b } }))
    const setCriteria = (c: Partial<CriteriaScores>) => setState(s => ({ ...s, criteria: { ...s.criteria, ...c } }))
    const setFinancials = (f: Partial<FinancialInputs>) => setState(s => ({ ...s, financials: { ...s.financials, ...f } }))
    const setPrefs = (p: Partial<Preferences>) => setState(s => ({ ...s, preferences: { ...s.preferences, ...p } }))

    function next() {
        if (step < 3) setState(s => ({ ...s, step: s.step + 1 }))
        else navigate('/results', { state: { evaluatorState: state } })
    }
    function back() { setState(s => ({ ...s, step: Math.max(0, s.step - 1) })) }

    const progress = ((step) / (STEPS.length - 1)) * 100

    return (
        <div style={{ padding: '3rem 0' }}>
            <div className="container" style={{ maxWidth: 740 }}>
                {/* Progress */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        {STEPS.map((s, i) => (
                            <span key={s} style={{
                                fontSize: '0.8rem', fontWeight: i === step ? 700 : 500,
                                color: i < step ? 'var(--accent)' : i === step ? 'var(--text)' : 'var(--text-muted)',
                                flex: 1, textAlign: i === 0 ? 'left' : i === STEPS.length - 1 ? 'right' : 'center',
                            }}>{s}</span>
                        ))}
                    </div>
                    <div style={{ height: 6, background: 'var(--border)', borderRadius: 99 }}>
                        <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent)', borderRadius: 99, transition: 'width .4s ease' }} />
                    </div>
                </div>

                <div className="card">
                    <h2 style={{ marginTop: 0, fontWeight: 800, fontSize: '1.4rem', marginBottom: '1.5rem' }}>
                        Step {step + 1}: {STEPS[step]}
                    </h2>

                    {/* Step 0: Basics */}
                    {step === 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <FieldRow label="Business Name"><input style={inp} value={state.basics.businessName} onChange={e => setBasics({ businessName: e.target.value })} placeholder="e.g. EcoBean Coffee" /></FieldRow>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <FieldRow label="Industry"><input style={inp} value={state.basics.industry} onChange={e => setBasics({ industry: e.target.value })} placeholder="e.g. F&B, SaaS, Retail" /></FieldRow>
                                <FieldRow label="Target Country"><input style={inp} value={state.basics.targetCountry} onChange={e => setBasics({ targetCountry: e.target.value })} placeholder="e.g. Kazakhstan, USA" /></FieldRow>
                            </div>
                            <FieldRow label="Business Stage">
                                <select style={inp} value={state.basics.stage} onChange={e => setBasics({ stage: e.target.value as any })}>
                                    <option value="idea">Idea</option>
                                    <option value="mvp">MVP / Prototype</option>
                                    <option value="active">Active Business</option>
                                </select>
                            </FieldRow>
                            <FieldRow label="Problem Statement">
                                <textarea style={{ ...inp, resize: 'vertical', minHeight: 80 }} value={state.basics.problemStatement} onChange={e => setBasics({ problemStatement: e.target.value })} placeholder="What problem do you solve?" />
                            </FieldRow>
                            <FieldRow label="Customer Segment">
                                <input style={inp} value={state.basics.customerSegment} onChange={e => setBasics({ customerSegment: e.target.value })} placeholder="Who are your target customers?" />
                            </FieldRow>
                            <FieldRow label="Unique Value Proposition">
                                <textarea style={{ ...inp, resize: 'vertical', minHeight: 80 }} value={state.basics.uniqueValueProposition} onChange={e => setBasics({ uniqueValueProposition: e.target.value })} placeholder="Why would customers choose you?" />
                            </FieldRow>
                        </div>
                    )}

                    {/* Step 1: Criteria */}
                    {step === 1 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                            <p style={{ margin: '0 0 0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                Rate each criterion from 1 (low/poor) to 10 (high/excellent). Be honest — this is your data.
                            </p>
                            {(Object.keys(criteriaLabels) as (keyof CriteriaScores)[]).map(key => (
                                <Slider
                                    key={key}
                                    label={criteriaLabels[key]}
                                    help={criteriaHelp[key]}
                                    value={state.criteria[key]}
                                    onChange={v => setCriteria({ [key]: v })}
                                />
                            ))}
                        </div>
                    )}

                    {/* Step 2: Financials */}
                    {step === 2 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <FieldRow label="Currency">
                                    <select style={inp} value={state.financials.currency} onChange={e => setFinancials({ currency: e.target.value as 'USD' | 'KZT' })}>
                                        <option value="USD">USD ($)</option>
                                        <option value="KZT">KZT (₸)</option>
                                    </select>
                                </FieldRow>
                                <FieldRow label="Initial Investment">
                                    <input type="number" style={inp} value={state.financials.initialInvestment} onChange={e => setFinancials({ initialInvestment: +e.target.value })} />
                                </FieldRow>
                                <FieldRow label="Monthly Fixed Costs">
                                    <input type="number" style={inp} value={state.financials.monthlyFixedCosts} onChange={e => setFinancials({ monthlyFixedCosts: +e.target.value })} />
                                </FieldRow>
                                <FieldRow label="Unit Cost (COGS)">
                                    <input type="number" style={inp} value={state.financials.unitCostCogs} onChange={e => setFinancials({ unitCostCogs: +e.target.value })} />
                                </FieldRow>
                                <FieldRow label="Price Per Unit">
                                    <input type="number" style={inp} value={state.financials.pricePerUnit} onChange={e => setFinancials({ pricePerUnit: +e.target.value })} />
                                </FieldRow>
                                <FieldRow label="Expected Monthly Sales (units)">
                                    <input type="number" style={inp} value={state.financials.expectedMonthlySales} onChange={e => setFinancials({ expectedMonthlySales: +e.target.value })} />
                                </FieldRow>
                                <FieldRow label="Monthly Growth Rate (%)">
                                    <input type="number" style={inp} value={state.financials.growthRateMonthly} onChange={e => setFinancials({ growthRateMonthly: +e.target.value })} />
                                </FieldRow>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Preferences */}
                    {step === 3 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <FieldRow label="Risk Tolerance">
                                <select style={inp} value={state.preferences.riskTolerance} onChange={e => setPrefs({ riskTolerance: e.target.value as any })}>
                                    <option value="low">Low — I want stability</option>
                                    <option value="medium">Medium — Balanced approach</option>
                                    <option value="high">High — Aggressive growth</option>
                                </select>
                            </FieldRow>
                            <FieldRow label="Time Horizon">
                                <select style={inp} value={state.preferences.timeHorizon} onChange={e => setPrefs({ timeHorizon: +e.target.value as any })}>
                                    <option value={3}>3 Months — Short-term sprint</option>
                                    <option value={6}>6 Months — Medium-term</option>
                                    <option value={12}>12 Months — One year plan</option>
                                    <option value={24}>24 Months — Long-term</option>
                                </select>
                            </FieldRow>
                            <FieldRow label="Business Model">
                                <select style={inp} value={state.preferences.businessModel} onChange={e => setPrefs({ businessModel: e.target.value as any })}>
                                    <option value="b2b">B2B — Selling to businesses</option>
                                    <option value="b2c">B2C — Selling to consumers</option>
                                    <option value="marketplace">Marketplace — Connecting buyers & sellers</option>
                                    <option value="subscription">Subscription — Recurring revenue</option>
                                </select>
                            </FieldRow>
                        </div>
                    )}

                    {/* Navigation */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                        <button onClick={back} className="btn btn-secondary" disabled={step === 0} style={{ opacity: step === 0 ? 0.4 : 1 }}>
                            ← Back
                        </button>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{step + 1} of {STEPS.length}</span>
                        <button onClick={next} className="btn btn-primary">
                            {step === 3 ? '🚀 Calculate Results' : 'Next →'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
