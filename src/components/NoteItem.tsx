import React from 'react';
import { Copy, Trash2, Check } from 'lucide-react';

interface NoteItemProps {
    id: string;
    text: string;
    onDelete: (id: string) => void;
    copyOnHover?: boolean;
}

export const NoteItem: React.FC<NoteItemProps> = ({ id, text, onDelete, copyOnHover }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const onMouseEnter = () => {
        if (copyOnHover && !copied) {
            handleCopy();
        }
    };

    return (
        <div
            className={`note-card ${copyOnHover ? 'hover-copy-enabled' : ''}`}
            onClick={handleCopy}
            onMouseEnter={onMouseEnter}
        >
            <button
                className="delete-button"
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(id);
                }}
                aria-label="Delete note"
            >
                <Trash2 size={14} />
            </button>

            <div className="note-content">
                <p className="note-text">{text}</p>
            </div>

            <div className="note-footer">
                <div className={`copy-indicator ${copied ? 'visible' : ''}`}>
                    <Check size={14} />
                    <span>Copied!</span>
                </div>
                {!copied && <Copy size={14} className="action-icon copy-icon" />}
            </div>
        </div>
    );
};
