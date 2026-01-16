
import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import PromptCard from '../components/PromptCard/PromptCard';
import './PromptLibrary.css';

const SAMPLE_PROMPTS = [
    {
        id: 1,
        title: "Meeting-Protokoll erstellen",
        department: "Verwaltung",
        category: "Texten",
        scenario: "Sie haben Notizen aus einem Netzplanungs-Meeting.",
        prompt: "Erstelle ein professionelles Meeting-Protokoll basierend auf den folgenden Notizen. Gliedere es in: 1. Teilnehmer, 2. Entscheidungen, 3. Offene Punkte (mit Verantwortlichen). Halte den Ton formell.",
        explanation: "Klare Strukturvorgabe hilft Copilot, die Notizen korrekt zu sortieren."
    },
    {
        id: 2,
        title: "Excel-Daten analysieren",
        department: "Technik",
        category: "Analyse",
        scenario: "Eine Tabelle mit Störungsdaten aus Q3.",
        prompt: "Analysiere diese Tabelle. Welche drei Störungsarten traten am häufigsten auf? Gibt es eine Korrelation zwischen Wetterbedingungen und Ausfällen? Erstelle eine Zusammenfassung in 3 Bulletpoints.",
        explanation: "Spezifische Fragen (Top 3, Korrelation) führen zu besseren Ergebnissen als 'Analysiere das'."
    },
    {
        id: 3,
        title: "Kunden-E-Mail entwerfen",
        department: "Vertrieb",
        category: "Texten",
        scenario: "Kunde beschwert sich über Preiserhöhung.",
        prompt: "Entwirf eine freundliche, aber bestimmte Antwort auf diese Kundenbeschwerde bezüglich der Preiserhöhung. Erkläre, dass die Erhöhung durch gestiegene Netzentgelte bedingt ist. Biete einen Beratungstermin zum Tarifwechsel an.",
        explanation: "Die Angabe von Tonalität (freundlich/bestimmt) und Kernargumenten (Netzentgelte) ist entscheidend."
    },
    {
        id: 4,
        title: "Python-Skript für Datumsformatierung",
        department: "IT",
        category: "Code",
        scenario: "Datumswerte müssen standardisiert werden.",
        prompt: "Schreibe eine Python-Funktion, die einen String im Format 'DD.MM.YYYY' in ein datetime-Objekt umwandelt. Füge Error-Handling hinzu, falls das Format falsch ist.",
        explanation: "Konkrete Anforderung an Input/Output und Fehlerbehandlung."
    },
    {
        id: 5,
        title: "Stellenanzeige optimieren",
        department: "HR",
        category: "Texten",
        scenario: "Stellenbeschreibung wirkt altbacken.",
        prompt: "Überarbeite diese Stellenanzeige für einen 'Netztechniker'. Mache sie attraktiver für jüngere Bewerber (Gen Z), betone Benefits wie E-Bike-Leasing und flexible Arbeitszeiten. Nutze eine duzende Ansprache.",
        explanation: "Zielgruppe (Gen Z) und gewünschte Tonalität definieren das Ergebnis."
    }
];

const PromptLibrary = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterDept, setFilterDept] = useState("Alle");

    const filteredPrompts = SAMPLE_PROMPTS.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.prompt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = filterDept === "Alle" || p.department === filterDept;

        return matchesSearch && matchesDept;
    });

    const departments = ["Alle", "Verwaltung", "Technik", "Vertrieb", "HR", "IT"];

    return (
        <div className="prompt-library">
            <div className="library-header">
                <h1>Prompt-Bibliothek</h1>
                <p>Ihre Sammlung für geprüfte ESB-Prompts. Kopieren, anpassen, nutzen.</p>
            </div>

            <div className="controls">
                <div className="search-bar">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Suche nach Thema oder Stichwort..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <Filter size={20} className="filter-icon" />
                    <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
                        {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="prompts-grid">
                {filteredPrompts.length > 0 ? (
                    filteredPrompts.map(prompt => (
                        <PromptCard key={prompt.id} {...prompt} />
                    ))
                ) : (
                    <div className="no-results">Keine Prompts gefunden.</div>
                )}
            </div>
        </div>
    );
};

export default PromptLibrary;
