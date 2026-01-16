
import { ShieldCheck, FileText, AlertOctagon } from 'lucide-react';
import TrafficLight from '../components/TrafficLight/TrafficLight';
import './Governance.css';

const Governance = () => {
    return (
        <div className="governance-page">
            <div className="governance-header">
                <h1>Governance & Sicherheit</h1>
                <p>Richtlinien für den verantwortungsvollen Umgang mit KI bei ESB.</p>
            </div>

            <div className="governance-grid">
                <div className="main-col">
                    <TrafficLight />

                    <div className="guidelines-card">
                        <h3><FileText size={20} /> Goldene Regeln</h3>
                        <ul>
                            <li><strong>Menschliche Kontrolle:</strong> KI-Ergebnisse müssen immer von einem Menschen geprüft werden ("Human in the Loop").</li>
                            <li><strong>Transparenz:</strong> Kennzeichnen Sie KI-generierte Inhalte, wenn sie an Externe (Kunden, Partner) gehen.</li>
                            <li><strong>Urheberrecht:</strong> Lade keine urheberrechtlich geschützten Werke Dritter hoch, um sie "umzuschreiben".</li>
                        </ul>
                    </div>
                </div>

                <div className="side-col">
                    <div className="alert-card">
                        <h3><AlertOctagon size={20} /> Wichtig</h3>
                        <p>
                            Bei Unsicherheiten kontaktieren Sie bitte den Datenschutzbeauftragten oder die IT-Security.
                            <br /><br />
                            <a href="mailto:security@esb.de">security@esb.de</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Governance;
