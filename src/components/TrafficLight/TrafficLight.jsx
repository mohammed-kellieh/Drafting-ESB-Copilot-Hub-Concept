
import { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import './TrafficLight.css';

const DATA_TYPES = [
    {
        id: 'public',
        name: 'Öffentliche Daten (Kategorie A)',
        description: 'Informationen, die bereits öffentlich zugänglich sind (z.B. Marketingmaterial, Pressemitteilungen).',
        examples: 'Webseitentexte, Flyer, veröffentlichte Geschäftsberichte.'
    },
    {
        id: 'internal',
        name: 'Interne Daten (Kategorie B)',
        description: 'Daten, die nur für Mitarbeiter bestimmt sind, aber keinen hohen Schaden bei Verlust verursachen.',
        examples: 'Interne Telefonlisten, Kantinenplan, Richtlinien, allgemeine Prozessbeschreibungen.'
    },
    {
        id: 'confidential',
        name: 'Vertrauliche Daten (Kategorie C)',
        description: 'Sensible Daten, deren Verlust Schaden anrichten würde oder gesetzlich geschützt ist.',
        examples: 'Personaldaten, Kundendaten, Vertragsdetails, Zählernummern, Passwörter.'
    }
];

const AI_TOOLS = [
    {
        id: 'public_ai',
        name: 'Öffentliche KI (ChatGPT Free, Bing Public)',
        rules: {
            public: 'allowed',
            internal: 'forbidden',
            confidential: 'forbidden'
        }
    },
    {
        id: 'enterprise_copilot',
        name: 'ESB Enterprise Copilot (M365)',
        rules: {
            public: 'allowed',
            internal: 'allowed',
            confidential: 'allowed_restricted' // Special case
        }
    }
];

const TrafficLight = () => {
    const [selectedData, setSelectedData] = useState(null);

    const getStatus = (toolId, dataId) => {
        const tool = AI_TOOLS.find(t => t.id === toolId);
        const status = tool.rules[dataId];

        if (status === 'allowed') return { icon: <CheckCircle className="icon green" />, text: 'Erlaubt', class: 'status-green' };
        if (status === 'allowed_restricted') return { icon: <AlertTriangle className="icon yellow" />, text: 'Erlaubt (mit Vorsicht)', class: 'status-yellow' };
        if (status === 'forbidden') return { icon: <XCircle className="icon red" />, text: 'Verboten', class: 'status-red' };
        return null;
    };

    return (
        <div className="traffic-light-container">
            <h3>Daten-Checker</h3>
            <p>Wählen Sie eine Datenkategorie aus, um die Zulässigkeit zu prüfen.</p>

            <div className="data-selector">
                {DATA_TYPES.map(type => (
                    <button
                        key={type.id}
                        className={`data-btn ${selectedData === type.id ? 'active' : ''}`}
                        onClick={() => setSelectedData(type.id)}
                    >
                        <div className="btn-content">
                            <strong>{type.name}</strong>
                            <small>{type.examples}</small>
                        </div>
                    </button>
                ))}
            </div>

            {selectedData && (
                <div className="result-panel">
                    <h4>Darf ich diese Daten verwenden?</h4>

                    <div className="tool-results">
                        {AI_TOOLS.map(tool => {
                            const status = getStatus(tool.id, selectedData);
                            return (
                                <div key={tool.id} className={`tool-card ${status.class}`}>
                                    <div className="tool-header">
                                        {status.icon}
                                        <span>{tool.name}</span>
                                    </div>
                                    <div className="tool-status">{status.text}</div>
                                    {status.class === 'status-yellow' && (
                                        <div className="warning-text">Nur für geschäftliche Zwecke. Ergebnisse kritisch prüfen. Keine Passwörter!</div>
                                    )}
                                    {status.class === 'status-red' && (
                                        <div className="warning-text">Daten verlassen den geschützten Bereich. Absolutes Verbot!</div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TrafficLight;
