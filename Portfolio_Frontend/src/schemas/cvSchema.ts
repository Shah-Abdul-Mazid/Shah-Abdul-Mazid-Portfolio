import { z } from 'zod';
import type { CVData } from '../data/cvData';

/**
 * Validates that a URL uses only https://, http://, or mailto: (or safe relative /path when allowed).
 * Blocks javascript:, data:, vbscript:, etc.
 */
export function isSafeUrl(url: string, allowRelative = false): boolean {
    const trimmed = url.trim();
    if (!trimmed) return true;
    if (allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
        return true;
    }
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
    } catch {
        return false;
    }
}

export function sanitizeUrl(url: string | undefined, allowRelative = false): string {
    if (!url) return '';
    const trimmed = url.trim();
    return isSafeUrl(trimmed, allowRelative) ? trimmed : '';
}

const safeUrlSchema = (allowRelative = false) =>
    z
        .string()
        .max(500)
        .refine((val) => isSafeUrl(val, allowRelative), {
            message: 'URL must start with https://, http://, or mailto:',
        });

export const cvPersonalSchema = z.object({
    name: z.string().trim().min(1).max(150),
    title: z.string().trim().min(1).max(250),
    tags: z.array(z.string().trim().max(80)).max(25),
    location: z.string().trim().min(1).max(150),
    email: z.string().trim().min(3).max(150),
    phone: z.string().trim().min(1).max(50),
    linkedin: safeUrlSchema(false),
    github: safeUrlSchema(false),
    scholar: safeUrlSchema(false).optional(),
    portfolio: safeUrlSchema(false).optional(),
    orcid: safeUrlSchema(false).optional(),
    researchgate: safeUrlSchema(false).optional(),
    avatarUrl: safeUrlSchema(true),
});

export const cvSkillCategorySchema = z.object({
    category: z.string().trim().min(1).max(120),
    items: z.array(z.string().trim().max(120)).max(60),
});

export const cvEducationItemSchema = z.object({
    degree: z.string().trim().min(1).max(200),
    institution: z.string().trim().min(1).max(200),
    period: z.string().trim().min(1).max(80),
    details: z.string().trim().max(400),
    result: z.string().trim().max(80).optional(),
    major: z.string().trim().max(200).optional(),
    group: z.string().trim().max(120).optional(),
});

export const cvLanguageSchema = z.object({
    name: z.string().trim().min(1).max(80),
    proficiency: z.string().trim().min(1).max(120),
});

export const cvAchievementSchema = z.object({
    label: z.string().trim().max(120).optional(),
    text: z.string().trim().min(1).max(600),
});

export const cvExperienceSchema = z.object({
    role: z.string().trim().min(1).max(200),
    company: z.string().trim().min(1).max(200),
    location: z.string().trim().max(150),
    period: z.string().trim().min(1).max(100),
    points: z.array(z.string().trim().max(600)).max(30),
});

export const cvMembershipSchema = z.object({
    title: z.string().trim().min(1).max(200),
    organization: z.string().trim().min(1).max(200),
    location: z.string().trim().max(150),
    period: z.string().trim().max(100),
    description: z.string().trim().max(600),
});

export const cvProjectSchema = z.object({
    title: z.string().trim().min(1).max(200),
    subtitle: z.string().trim().max(250),
    description: z.string().trim().max(1500),
    points: z.array(z.string().trim().max(600)).max(25),
    tech: z.array(z.string().trim().max(80)).max(40),
    githubUrl: safeUrlSchema(false).optional(),
    liveUrl: safeUrlSchema(false).optional(),
});

export const cvPublicationSchema = z.object({
    title: z.string().trim().min(1).max(400),
    authors: z.string().trim().max(400).optional(),
    year: z.string().trim().max(30),
    conference: z.string().trim().max(300),
    doi: z.string().trim().max(200).optional(),
    url: safeUrlSchema(false).optional(),
});

export const cvDetailedCertificationSchema = z.object({
    title: z.string().trim().min(1).max(250),
    issuer: z.string().trim().min(1).max(200),
    date: z.string().trim().max(80),
    credentialId: z.string().trim().max(150),
    description: z.string().trim().max(800),
    highlights: z.array(z.string().trim().max(400)).max(20),
});

export const cvCompetitionSchema = z.object({
    title: z.string().trim().min(1).max(250),
    organizer: z.string().trim().max(200),
    year: z.string().trim().max(40),
});

export const cvReferenceSchema = z.object({
    label: z.string().trim().max(120),
    name: z.string().trim().min(1).max(150),
    affiliation: z.string().trim().max(250),
    role: z.string().trim().max(200).optional(),
    email: z.string().trim().max(150),
});

export const cvProfileSchema = z.object({
    label: z.string().trim().min(1).max(100),
    url: safeUrlSchema(false),
    text: z.string().trim().min(1).max(250),
});

export const cvDataSchema: z.ZodType<CVData> = z.object({
    personal: cvPersonalSchema,
    summary: z.string().trim().min(1).max(4000),
    skills: z.array(cvSkillCategorySchema).max(40),
    education: z.array(cvEducationItemSchema).max(20),
    languages: z.array(cvLanguageSchema).max(20),
    toolsAndPlatforms: z.array(cvSkillCategorySchema).max(30),
    keyAchievements: z.array(cvAchievementSchema).max(30),
    researchInterests: z.array(z.string().trim().max(300)).max(40),
    careerFocus: z.array(z.string().trim().max(300)).max(30),
    experience: z.array(cvExperienceSchema).max(30),
    memberships: z.array(cvMembershipSchema).max(20),
    publications: z.array(cvPublicationSchema).max(60),
    certifications: z.array(z.string().trim().max(300)).max(80),
    detailedCertifications: z.array(cvDetailedCertificationSchema).max(60),
    competitions: z.array(cvCompetitionSchema).max(40),
    references: z.array(cvReferenceSchema).max(20),
    projects: z.array(cvProjectSchema).max(40),
    profiles: z.array(cvProfileSchema).max(30),
});
