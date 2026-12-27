import React from 'react';

interface GradientTitleProps {
    text: string;
}

/**
 * Safely renders a section title with the last word wrapped in `.gradient-text`
 * using pure JSX (no dangerouslySetInnerHTML / XSS surface).
 */
export const GradientTitle: React.FC<GradientTitleProps> = ({ text }) => {
    const trimmed = text.trim();
    const lastSpace = trimmed.lastIndexOf(' ');
    if (lastSpace === -1) {
        return <span className="gradient-text">{trimmed}</span>;
    }
    const prefix = trimmed.slice(0, lastSpace + 1);
    const lastWord = trimmed.slice(lastSpace + 1);
    return (
        <span>
            {prefix}
            <span className="gradient-text">{lastWord}</span>
        </span>
    );
};

export default GradientTitle;
