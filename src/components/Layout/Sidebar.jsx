
import { LayoutDashboard, GraduationCap, MessageSquareText, ShieldCheck, Zap } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">ESB Hub</div>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/academy" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <GraduationCap size={20} />
                    <span>Academy</span>
                </NavLink>

                <NavLink to="/prompts" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <MessageSquareText size={20} />
                    <span>Prompts</span>
                </NavLink>

                <NavLink to="/governance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <ShieldCheck size={20} />
                    <span>Governance</span>
                </NavLink>

                <NavLink to="/process" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Zap size={20} />
                    <span>Prozesse</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <div className="user-info">
                    <div className="avatar">TM</div>
                    <div className="details">
                        <span className="name">Thomas Müller</span>
                        <span className="role">Netzplanung</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
