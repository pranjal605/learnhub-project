import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="glass-panel" style={{
            marginTop: 'auto',
            padding: '4rem 0 2rem',
            borderTop: '1px solid var(--glass-border)',
            background: 'rgba(5, 5, 7, 0.8)'
        }}>
            <div className="container">
                <div className="grid grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'white' }}>LearnHub</span>
                        </Link>
                        <p style={{ fontSize: '0.9rem', maxWidth: '250px' }}>
                            The ultimate learning aggregator for Computer Science students. Master your subjects with structured roadmaps.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Platform</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <li><Link to="/subjects" className="nav-link-item" style={{ padding: 0 }}>Subjects</Link></li>
                            <li><Link to="/career-navigator" className="nav-link-item" style={{ padding: 0 }}>Roadmaps</Link></li>
                            <li><Link to="/practice/dsa/arrays" className="nav-link-item" style={{ padding: 0 }}>Practice</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Resources</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <li><a href="#" className="nav-link-item" style={{ padding: 0 }}>Documentation</a></li>
                            <li><a href="#" className="nav-link-item" style={{ padding: 0 }}>Community</a></li>
                            <li><a href="#" className="nav-link-item" style={{ padding: 0 }}>Help Center</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Social</h4>
                        <div className="flex gap-4">
                            <a href="#" className="nav-link-item" style={{ padding: '8px', borderRadius: '50%' }}><Github size={20} /></a>
                            <a href="#" className="nav-link-item" style={{ padding: '8px', borderRadius: '50%' }}><Twitter size={20} /></a>
                            <a href="#" className="nav-link-item" style={{ padding: '8px', borderRadius: '50%' }}><Linkedin size={20} /></a>
                        </div>
                    </div>
                </div>

                <div style={{
                    paddingTop: '2rem',
                    borderTop: '1px solid var(--glass-border)',
                    display: 'flex',
                    justifyContent: 'between',
                    alignItems: 'center',
                    fontSize: '0.85rem'
                }}>
                    <p>© {new Date().getFullYear()} LearnHub. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        Made with <Heart size={14} color="var(--accent)" fill="var(--accent)" /> by Antigravity
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
