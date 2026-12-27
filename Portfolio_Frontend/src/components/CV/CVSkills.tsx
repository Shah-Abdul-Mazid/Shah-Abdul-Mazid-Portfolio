import React from 'react';
import { useCV } from '../../context/CVContext';

export const CVSkills: React.FC = () => {
    const { cvData } = useCV();
    return (
        <section className="cv-section">
            <h3 className="cv-section-heading">Technical Skills</h3>
            {cvData.skills.map((skillGroup, idx) => (
                <div key={idx} className="cv-skill-entry">
                    <span className="cv-bold">{skillGroup.category}:</span>{' '}
                    <span>{skillGroup.items.join(', ')}</span>
                </div>
            ))}
        </section>
    );
};

export default CVSkills;
