import { Link, useLocation } from 'react-router-dom';
import { Home, PieChart, Activity, Settings, HelpCircle, FileText } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', name: 'Dashboard', icon: Home },
        { path: '/input', name: 'Financial Input', icon: FileText },
        { path: '/risk', name: 'Risk Analytics', icon: Activity },
        { path: '/goals', name: 'Goals', icon: PieChart },
    ];

    const bottomItems = [
        { path: '#', name: 'Settings', icon: Settings },
        { path: '#', name: 'Help', icon: HelpCircle },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon"></div>
                <h2>FinGuard AI</h2>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-group">
                    <p className="nav-group-title">MAIN</p>
                    <ul>
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <li key={item.name}>
                                    <Link to={item.path} className={`nav-link ${isActive ? 'active' : ''}`}>
                                        <Icon className="nav-icon" size={20} />
                                        <span>{item.name}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>

            <div className="sidebar-bottom">
                <ul>
                    {bottomItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li key={item.name}>
                                <Link to={item.path} className="nav-link">
                                    <Icon className="nav-icon" size={20} />
                                    <span>{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
