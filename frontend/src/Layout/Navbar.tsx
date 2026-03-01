import { Bell, Moon, Sun, User } from 'lucide-react';
import './Navbar.css';
import { Link } from 'react-router-dom';

interface NavbarProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
    isLanding?: boolean;
}

const Navbar = ({ theme, toggleTheme, isLanding = false }: NavbarProps) => {
    return (
        <header className={`navbar ${isLanding ? 'navbar-landing' : ''}`}>
            <div className="navbar-container">
                {isLanding && (
                    <div className="navbar-brand">
                        <div className="logo-icon-small"></div>
                        <h2>FinGuard AI</h2>
                    </div>
                )}

                {!isLanding && (
                    <div className="navbar-search">
                        <input type="text" placeholder="Search accounts, loans, insights..." className="nav-search-input" />
                    </div>
                )}

                <div className="navbar-actions">
                    <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>

                    <button className="icon-btn" aria-label="Notifications">
                        <Bell size={20} />
                        <span className="notification-badge"></span>
                    </button>

                    {isLanding ? (
                        <Link to="/input" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                            Launch App
                        </Link>
                    ) : (
                        <div className="user-profile">
                            <div className="avatar">
                                <User size={20} color="#fff" />
                            </div>
                            <span className="user-name">Alex M.</span>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
