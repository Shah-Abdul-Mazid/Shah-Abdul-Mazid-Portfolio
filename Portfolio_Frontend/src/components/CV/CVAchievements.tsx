import React, { useMemo } from 'react';
import { useCV } from '../../context/CVContext';
import { usePortfolio } from '../../context/PortfolioContext';
import { getUpdatedAchievements } from '../../utils/buildAchievements';

export const CVAchievements: React.FC = () => {
    const { data: portfolioData } = usePortfolio();
    const { cvData } = useCV();

    const achievements = useMemo(() =>
        getUpdatedAchievements(
            portfolioData?.papers,
            portfolioData?.certifications,
            cvData.keyAchievements.map(a => a.text)
        ),
        [portfolioData?.papers, portfolioData?.certifications, cvData.keyAchievements]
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
