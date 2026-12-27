import React from 'react';
import { useCV } from '../../context/CVContext';

export const CVSummary: React.FC = () => {
    const { cvData } = useCV();
    return (
        <section className="cv-section cv-summary-box">
            <h3 className="cv-section-heading">Professional Summary</h3>
            <p className="cv-summary-text">{cvData.summary}</p>
        </section>
    );
};

export default CVSummary;
