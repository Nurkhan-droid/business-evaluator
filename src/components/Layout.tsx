import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <span className="logo-icon">◇</span>
            Business Evaluator
          </Link>
          <nav className="nav">
            <Link to="/evaluator">Evaluator</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/evaluator" className="btn btn-primary">Start Evaluation</Link>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="logo-icon">◇</span> Business Evaluator
          </div>
          <div className="footer-links">
            <Link to="/evaluator">Evaluator</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} Business Evaluator. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
