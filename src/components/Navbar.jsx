import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, User, LogOut, Sparkles } from 'lucide-react';

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const isLoggedIn = false;

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar-glass">
            <div className="container flex flex-wrap justify-between items-center py-4">
                <Link to="/" className="flex items-center gap-2">
                    <div className="logo-icon">
                        <BookOpen size={24} color="white" />
                    </div>
                    <span className="logo-text" style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '-0.5px'
                    }}>
                        LearnHub
                    </span>
                </Link>

                <div className="nav-links flex items-center gap-2">
                    <NavLink to="/subjects" active={isActive('/subjects')}>Subjects</NavLink>
                    <NavLink to="/career-navigator" active={isActive('/career-navigator')} badge="New">
                        <Sparkles size={16} />
                        Navigator
                    </NavLink>

                    <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>

                    <Link to="/profile" className={`nav-link-item ${isActive('/profile') ? 'active' : ''}`} style={{ padding: '10px', borderRadius: '50%' }}>
                        <User size={20} />
                    </Link>

                    {isLoggedIn ? (
                        <>
                            <Link to="/dashboard" className="nav-link-item">Dashboard</Link>
                            <button className="btn btn-outline" style={{ padding: '8px' }}>
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <Link to="/auth" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

const NavLink = ({ to, children, active, badge }) => (
    <Link to={to} className={`nav-link-item ${active ? 'active' : ''}`} style={{ position: 'relative' }}>
        {children}
        {badge && (
            <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: 'var(--accent)',
                color: 'white',
                fontSize: '0.6rem',
                padding: '2px 6px',
                borderRadius: '10px',
                fontWeight: 'bold'
            }}>{badge}</span>
        )}
    </Link>
);

export default Navbar;
