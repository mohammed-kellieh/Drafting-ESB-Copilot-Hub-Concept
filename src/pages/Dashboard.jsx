
import { MessageSquareText, ShieldCheck, Zap, ArrowRight, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Willkommen im ESB Copilot Hub</h1>
                    <p>
                        Ihr zentraler Ort für KI-Enablement, sichere Nutzung und Prozessoptimierung.
                        Entdecken Sie, wie Copilot Ihren Arbeitsalltag erleichtern kann.
                    </p>
                    <div className="hero-actions">
                        <Link to="/academy" className="btn btn-primary">
                            Jetzt starten
                        </Link>
                        <Link to="/governance" className="btn btn-outline">
                            Sicherheitshinweise
                        </Link>
                    </div>
                </div>
                <div className="hero-widget">
                    <div className="tip-card">
                        <div className="tip-header">
                            <Lightbulb size={20} className="tip-icon" />
                            <span>Tipp des Tages</span>
                        </div>
                        <h3>PDFs zusammenfassen</h3>
                        <p>
                            Wussten Sie schon? Sie können Copilot in Edge nutzen, um lange PDFs in Sekunden
                            zusammenzufassen. Einfach PDF öffnen und "Fasse dies zusammen" eingeben.
                        </p>
                    </div>
                </div>
            </section>

            {/* Quick Links */}
            <section className="quick-links">
                <h2>Schnellzugriff</h2>
                <div className="links-grid">
                    <Link to="/prompts" className="link-card">
                        <div className="icon-wrapper blue">
                            <MessageSquareText size={24} />
                        </div>
                        <div className="card-content">
                            <h3>Prompt-Bibliothek</h3>
                            <p>Vorlagen für E-Mails, Berichte und Analysen.</p>
                        </div>
                        <ArrowRight size={16} className="arrow-icon" />
                    </Link>

                    <Link to="/governance" className="link-card">
                        <div className="icon-wrapper red">
                            <ShieldCheck size={24} />
                        </div>
                        <div className="card-content">
                            <h3>Daten-Checker</h3>
                            <p>Prüfen Sie, welche Daten in Copilot sicher sind.</p>
                        </div>
                        <ArrowRight size={16} className="arrow-icon" />
                    </Link>

                    <Link to="/process" className="link-card">
                        <div className="icon-wrapper green">
                            <Zap size={24} />
                        </div>
                        <div className="card-content">
                            <h3>Prozess-Labor</h3>
                            <p>Ideen einreichen und Automatisierung starten.</p>
                        </div>
                        <ArrowRight size={16} className="arrow-icon" />
                    </Link>
                </div>
            </section>

            {/* News Feed */}
            <section className="news-section">
                <div className="section-header">
                    <h2>Aktuelles zu KI bei ESB</h2>
                    <a href="#" className="view-all">Alle anzeigen</a>
                </div>
                <div className="news-list">
                    <div className="news-item">
                        <div className="news-date">15. Jan</div>
                        <div className="news-content">
                            <h4>M365 Copilot Rollout in der Netzplanung</h4>
                            <p>Ab sofort steht Copilot allen Mitarbeitenden im Bereich Technik zur Verfügung...</p>
                        </div>
                    </div>
                    <div className="news-item">
                        <div className="news-date">10. Jan</div>
                        <div className="news-content">
                            <h4>Update der KI-Richtlinie (v2.1)</h4>
                            <p>Neue Regelungen für den Umgang mit Kundendaten (Kategorie C) wurden verabschiedet.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
