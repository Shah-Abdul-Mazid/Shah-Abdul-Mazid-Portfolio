import React, { useMemo } from 'react';
import { useCV } from '../../context/CVContext';

export const CVAchievements: React.FC = () => {
    const { cvData } = useCV();

    const achievements = useMemo(
        () => cvData.keyAchievements.map(a => (a.label ? `${a.label}: ${a.text}` : a.text)),
        [cvData.keyAchievements]
    );

    return (
        <section className="cv-section">
            <h3 className="cv-section-heading">Key Achievements</h3>
            <ul className="cv-bullet-list">
                {achievements.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>
        </section>
    );
};

export default CVAchievements;
