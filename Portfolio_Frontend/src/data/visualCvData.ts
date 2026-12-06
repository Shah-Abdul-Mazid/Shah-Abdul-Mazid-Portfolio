import {
    cvData,
    type CVAchievementItem,
    type CVCompetitionItem,
    type CVDetailedCertification,
    type CVEducationItem,
    type CVExperienceItem,
    type CVHighlightItem,
    type CVMembershipItem,
    type CVProjectItem,
    type CVPublicationItem,
    type CVReferenceItem,
    type CVSkillCategory,
    type CVData,
} from './cvData';

export type VisualCvPersonal = CVData['personal'];
export type VisualCvSkill = CVSkillCategory;
export type VisualCvEducation = CVEducationItem;
export type VisualCvLanguage = { name: string; proficiency: string };
export type VisualCvHighlight = CVHighlightItem;
export type VisualCvAchievement = CVAchievementItem;
export type VisualCvExperience = CVExperienceItem;
export type VisualCvMembership = CVMembershipItem;
export type VisualCvProject = CVProjectItem;
export type VisualCvPublication = CVPublicationItem;
export type VisualCvDetailedCertification = CVDetailedCertification;
export type VisualCvCompetition = CVCompetitionItem;
export type VisualCvReference = CVReferenceItem;

export interface VisualCvData {
    personal: VisualCvPersonal;
    summary: string;
    skills: VisualCvSkill[];
    education: VisualCvEducation[];
    languages: VisualCvLanguage[];
    researchInterests: string[];
    careerFocus: string[];
    toolsAndPlatforms: VisualCvSkill[];
    achievements: string[];
    keyAchievements: VisualCvAchievement[];
    highlights: VisualCvHighlight[];
    experience: VisualCvExperience[];
    memberships: VisualCvMembership[];
    projects: VisualCvProject[];
    publications: VisualCvPublication[];
    certifications: string[];
    detailedCertifications: VisualCvDetailedCertification[];
    competitions: VisualCvCompetition[];
    references: VisualCvReference[];
    profiles: { label: string; url: string; text: string }[];
}

/**
 * Visual CV Data — derived directly from `cvData` so both modules share
 * a single, consistent, type-safe source of truth.
 */
export const visualCvData: VisualCvData = {
    personal: cvData.personal,
    summary: cvData.summary,
    skills: cvData.skills,
    education: cvData.education,
    languages: cvData.languages,
    researchInterests: cvData.researchInterests,
    careerFocus: cvData.careerFocus,
    toolsAndPlatforms: cvData.toolsAndPlatforms,
    achievements: cvData.achievements,
    keyAchievements: cvData.keyAchievements,
    highlights: cvData.highlights,
    experience: cvData.experience,
    memberships: cvData.memberships,
    projects: cvData.projects,
    publications: cvData.publications,
    certifications: cvData.certifications,
    detailedCertifications: cvData.detailedCertifications,
    competitions: cvData.competitions,
    references: cvData.references,
    profiles: cvData.profiles,
};
