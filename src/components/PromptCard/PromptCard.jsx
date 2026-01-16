
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import './PromptCard.css';

const PromptCard = ({ title, category, department, scenario, prompt, explanation }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="prompt-card">
            <div className="prompt-header">
                <div className="badges">
                    <span className="badge department">{department}</span>
                    <span className="badge category">{category}</span>
                </div>
            </div>

            <h3 className="prompt-title">{title}</h3>
            <p className="prompt-scenario">{scenario}</p>

            <div className="prompt-box">
                <code>{prompt}</code>
                <button className="copy-btn" onClick={handleCopy} title="Prompt kopieren">
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
            </div>

            {explanation && (
                <div className="prompt-explanation">
                    <strong>Warum es funktioniert:</strong> {explanation}
                </div>
            )}
        </div>
    );
};

export default PromptCard;
