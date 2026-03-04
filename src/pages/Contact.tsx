import { useState } from 'react'

export default function Contact() {
    const [sent, setSent] = useState(false)
    const [form, setForm] = useState({ name: '', email: '', message: '' })

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setSent(true)
    }

    const inputStyle: React.CSSProperties = {
        width: '100%', padding: '0.75rem 1rem',
        border: '1px solid var(--border)', borderRadius: 'var(--radius)',
        background: 'var(--bg-subtle)', fontSize: '1rem',
        outline: 'none', transition: 'border-color .15s',
    }

    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container" style={{ maxWidth: 680 }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Get in Touch</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
                    Have a question, feedback, or partnership inquiry? We'd love to hear from you.
                </p>

                {sent ? (
                    <div className="card card-highlight" style={{ textAlign: 'center', padding: '3rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                        <h2 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Message Sent!</h2>
                        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                            Thanks for reaching out. We'll get back to you within 1–2 business days.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div>
                            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem' }}>Name</label>
                            <input
                                style={inputStyle}
                                required
                                placeholder="Your full name"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem' }}>Email</label>
                            <input
                                type="email"
                                style={inputStyle}
                                required
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem' }}>Message</label>
                            <textarea
                                style={{ ...inputStyle, resize: 'vertical', minHeight: 130 }}
                                required
                                placeholder="Tell us what's on your mind…"
                                value={form.message}
                                onChange={e => setForm({ ...form, message: e.target.value })}
                                onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', padding: '0.875rem 2rem', fontSize: '1rem' }}>
                            Send Message →
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}
