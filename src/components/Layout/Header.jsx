
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-breadcrumbs">
                <span className="breadcrumb-root">ESB Copilot Hub</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">Übersicht</span>
            </div>

            <div className="header-actions">
                <input type="text" placeholder="Suche..." className="search-input" />
            </div>
        </header>
    );
};

export default Header;
