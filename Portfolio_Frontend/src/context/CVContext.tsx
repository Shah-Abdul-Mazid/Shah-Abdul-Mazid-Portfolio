import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { cvData as staticCvData, type CVData } from '../data/cvData';
import { cvDataSchema, sanitizeUrl } from '../schemas/cvSchema';
import type { ATSCvData } from '../data/atsCvData';
import type { VisualCvData } from '../data/visualCvData';

interface CVContextType {
    cvData: CVData;
    isLoading: boolean;
    error: string | null;
    updatedAt: string | null;
    refreshCV: () => Promise<void>;
    saveCV: (nextData: CVData) => Promise<{ ok: boolean; error?: string; updatedAt?: string }>;
}

const CVContext = createContext<CVContextType | undefined>(undefined);

function sanitizeCvData(raw: CVData): CVData {
    return {
        ...raw,
        personal: {
            ...raw.personal,
            linkedin: sanitizeUrl(raw.personal.linkedin, false),
            github: sanitizeUrl(raw.personal.github, false),
            scholar: sanitizeUrl(raw.personal.scholar, false),
            portfolio: sanitizeUrl(raw.personal.portfolio, false),
            orcid: sanitizeUrl(raw.personal.orcid, false),
            researchgate: sanitizeUrl(raw.personal.researchgate, false),
            avatarUrl: sanitizeUrl(raw.personal.avatarUrl, true) || '/resume/FD-109767.jpg',
        },
        projects: raw.projects.map(p => ({
            ...p,
            githubUrl: sanitizeUrl(p.githubUrl, false),
            liveUrl: sanitizeUrl(p.liveUrl, false),
        })),
        publications: raw.publications.map(pub => ({
            ...pub,
            url: sanitizeUrl(pub.url, false),
        })),
        profiles: raw.profiles.map(prof => ({
            ...prof,
            url: sanitizeUrl(prof.url, false),
        })),
    };
}

export function toVisualCvData(cv: CVData): VisualCvData {
    return {
        personal: cv.personal,
        summary: cv.summary,
        skills: cv.skills,
        education: cv.education,
        languages: cv.languages,
        researchInterests: cv.researchInterests,
        careerFocus: cv.careerFocus,
        toolsAndPlatforms: cv.toolsAndPlatforms,
        keyAchievements: cv.keyAchievements,
        experience: cv.experience,
        memberships: cv.memberships,
        projects: cv.projects,
        publications: cv.publications,
        certifications: cv.certifications,
        detailedCertifications: cv.detailedCertifications,
        competitions: cv.competitions,
        references: cv.references,
        profiles: cv.profiles,
    };
}

export function toAtsCvData(cv: CVData): ATSCvData {
    return {
        personal: {
            name: cv.personal.name,
            title: cv.personal.title,
            location: cv.personal.location,
            email: cv.personal.email,
            phone: cv.personal.phone,
            linkedin: cv.personal.linkedin,
            github: cv.personal.github,
            portfolio: cv.personal.portfolio || 'https://shahabdulmazidezan.me',
        },
        summary: cv.summary,
        skills: cv.skills,
        experience: cv.experience,
        education: cv.education.map(edu => ({
            degree: edu.degree,
            institution: edu.institution,
            location: cv.personal.location,
            period: edu.period,
            major: edu.major,
            details: edu.details,
            result: edu.result,
        })),
        projects: cv.projects.map(p => ({
            title: p.title,
            subtitle: p.subtitle,
            points: p.points.length > 0 ? p.points : (p.description ? [p.description] : []),
            technologies: p.tech,
        })),
        publications: cv.publications.map(pub => ({
            title: pub.title,
            year: pub.year,
            venue: pub.conference,
        })),
        certifications: cv.detailedCertifications.map(c => ({
            name: c.title,
            issuer: c.issuer,
            date: c.date,
        })),
        competitions: cv.competitions,
        onlineProfiles: cv.profiles.map(p => ({
            name: p.label,
            url: p.url,
            label: p.text,
        })),
        languages: cv.languages.map(l => ({
            name: l.name,
            level: l.proficiency,
        })),
    };
}

export const CVProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cvData, setCvData] = useState<CVData>(() => sanitizeCvData(staticCvData));
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [updatedAt, setUpdatedAt] = useState<string | null>(null);

    const refreshCV = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/cv', { method: 'GET', cache: 'no-store' });
            if (!res.ok) {
                throw new Error(`Failed to fetch CV (${res.status})`);
            }
            const json = await res.json();
            if (json?.data) {
                const parsed = cvDataSchema.safeParse(json.data);
                if (parsed.success) {
                    setCvData(sanitizeCvData(parsed.data));
                    setUpdatedAt(json.updatedAt || null);
                } else {
                    console.warn('CV API data failed schema check; using static fallback.', parsed.error);
                }
            }
        } catch (err: any) {
            console.warn('CV API unavailable; using static fallback:', err?.message || err);
            setError(err?.message || 'Unable to load live CV data; showing saved fallback.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshCV();
    }, [refreshCV]);

    const saveCV = useCallback(async (nextData: CVData): Promise<{ ok: boolean; error?: string; updatedAt?: string }> => {
        const parsed = cvDataSchema.safeParse(nextData);
        if (!parsed.success) {
            const firstIssue = parsed.error.issues[0];
            return {
                ok: false,
                error: `Validation error at ${firstIssue.path.join('.') || 'root'}: ${firstIssue.message}`,
            };
        }

        const clean = sanitizeCvData(parsed.data);
        try {
            const res = await fetch('/api/cv', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(clean),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                return {
                    ok: false,
                    error: json?.detail || json?.message || `Save failed (${res.status})`,
                };
            }
            const saved = json?.data ? sanitizeCvData(json.data) : clean;
            setCvData(saved);
            setUpdatedAt(json?.updatedAt || new Date().toISOString());
            return { ok: true, updatedAt: json?.updatedAt };
        } catch (err: any) {
            return { ok: false, error: err?.message || 'Network error while saving CV.' };
        }
    }, []);

    return (
        <CVContext.Provider value={{ cvData, isLoading, error, updatedAt, refreshCV, saveCV }}>
            {children}
        </CVContext.Provider>
    );
};

export const useCV = () => {
    const ctx = useContext(CVContext);
    if (!ctx) {
        throw new Error('useCV must be used within a CVProvider');
    }
    return ctx;
};
