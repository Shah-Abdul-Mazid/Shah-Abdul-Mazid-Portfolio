import React, { useState, useEffect } from 'react';
import { useCV } from '../../context/CVContext';
import type { CVData } from '../../data/cvData';
import { cvDataSchema } from '../../schemas/cvSchema';
import { Save, Plus, Trash2, ArrowUp, ArrowDown, Code, FileText, CheckCircle2, AlertCircle, RotateCcw, Clock, ExternalLink } from 'lucide-react';

type EditorSubTab =
    | 'personal'
    | 'achievements'
    | 'skills'
    | 'experience'
    | 'projects'
    | 'extras'
    | 'json';

function moveItem<T>(arr: T[], index: number, direction: -1 | 1): T[] {
    const target = index + direction;
    if (target < 0 || target >= arr.length) return arr;
    const next = [...arr];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    return next;
}

export const CVEditor: React.FC = () => {
    const { cvData, updatedAt, saveCV, refreshCV } = useCV();
    const [draft, setDraft] = useState<CVData>(cvData);
    const [subTab, setSubTab] = useState<EditorSubTab>('personal');
    const [rawJson, setRawJson] = useState<string>(() => JSON.stringify(cvData, null, 2));
    const [jsonError, setJsonError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

    useEffect(() => {
        setDraft(cvData);
        setRawJson(JSON.stringify(cvData, null, 2));
    }, [cvData]);

    const switchSubTab = (next: EditorSubTab) => {
        if (next === 'json') {
            setRawJson(JSON.stringify(draft, null, 2));
            setJsonError(null);
        }
        setSubTab(next);
    };

    const handleApplyJson = () => {
        setJsonError(null);
        try {
            const parsedJson = JSON.parse(rawJson);
            const checked = cvDataSchema.safeParse(parsedJson);
            if (!checked.success) {
                const issue = checked.error.issues[0];
                setJsonError(`Schema validation error at "${issue.path.join('.') || 'root'}": ${issue.message}`);
                return false;
            }
            setDraft(checked.data);
            setStatus({ type: 'success', msg: 'JSON validated and applied to draft.' });
            return true;
        } catch (err: any) {
            setJsonError(`Invalid JSON syntax: ${err?.message || 'Parse error'}`);
            return false;
        }
    };

    const handleSaveAndPublish = async () => {
        setStatus(null);
        let payloadToSave = draft;

        if (subTab === 'json') {
            try {
                const parsedJson = JSON.parse(rawJson);
                const checked = cvDataSchema.safeParse(parsedJson);
                if (!checked.success) {
                    const issue = checked.error.issues[0];
                    const msg = `Schema error at "${issue.path.join('.') || 'root'}": ${issue.message}`;
                    setJsonError(msg);
                    setStatus({ type: 'error', msg });
                    return;
                }
                payloadToSave = checked.data;
                setDraft(checked.data);
                setJsonError(null);
            } catch (err: any) {
                const msg = `Invalid JSON: ${err?.message || 'Parse error'}`;
                setJsonError(msg);
                setStatus({ type: 'error', msg });
                return;
            }
        }

        setSaving(true);
        const result = await saveCV(payloadToSave);
        setSaving(false);

        if (result.ok) {
            setStatus({ type: 'success', msg: 'CV data saved & published to database!' });
            setTimeout(() => setStatus(null), 5000);
        } else {
            setStatus({ type: 'error', msg: result.error || 'Failed to publish CV data.' });
        }
    };

    const ReorderControls = ({
        index,
        length,
        onMove,
        onDelete,
    }: {
        index: number;
        length: number;
        onMove: (dir: -1 | 1) => void;
        onDelete: () => void;
    }) => (
        <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn-icon" disabled={index === 0} onClick={() => onMove(-1)} title="Move Up" style={{ opacity: index === 0 ? 0.35 : 1 }}>
                <ArrowUp size={14} />
            </button>
            <button type="button" className="btn-icon" disabled={index === length - 1} onClick={() => onMove(1)} title="Move Down" style={{ opacity: index === length - 1 ? 0.35 : 1 }}>
                <ArrowDown size={14} />
            </button>
            <button type="button" className="btn-icon danger" onClick={onDelete} title="Remove">
                <Trash2 size={14} />
            </button>
        </div>
    );

    const subTabs: { id: EditorSubTab; label: string; icon?: React.ReactNode }[] = [
        { id: 'personal', label: 'Personal & Summary' },
        { id: 'achievements', label: 'Key Achievements' },
        { id: 'skills', label: 'Skills & Tools' },
        { id: 'experience', label: 'Experience & Education' },
        { id: 'projects', label: 'Projects & Papers' },
        { id: 'extras', label: 'Certs, Refs & Profiles' },
        { id: 'json', label: 'Raw JSON', icon: <Code size={14} /> },
    ];

    return (
        <div className="tab-pane">
            {/* Header Bar */}
            <div className="pane-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h2 className="pane-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FileText size={22} /> Resume / CV Manager
                    </h2>
                    <p className="pane-desc">
                        Manage live Visual CV and ATS CV data stored in MongoDB. Changes update `/resume`, `/resume/visual`, and `/resume/ats` immediately.
                    </p>
                    {updatedAt && (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '0.78rem', color: '#94a3b8' }}>
                            <Clock size={13} /> Last published: {new Date(updatedAt).toLocaleString()}
                        </div>
                    )}
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <a
                        href="/resume/visual"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                    >
                        <ExternalLink size={14} /> Preview Visual CV
                    </a>
                    <button type="button" onClick={() => refreshCV()} className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <RotateCcw size={14} /> Reload
                    </button>
                    <button type="button" onClick={handleSaveAndPublish} disabled={saving} className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <Save size={15} /> {saving ? 'Publishing...' : 'Save & Publish'}
                    </button>
                </div>
            </div>

            {status && (
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 16px',
                        borderRadius: '10px',
                        marginBottom: '16px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        background: status.type === 'success' ? 'rgba(16,185,129,0.12)' : 'rgba(244,63,94,0.12)',
                        border: `1px solid ${status.type === 'success' ? 'rgba(16,185,129,0.35)' : 'rgba(244,63,94,0.35)'}`,
                        color: status.type === 'success' ? '#34d399' : '#fb7185',
                    }}
                >
                    {status.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    {status.msg}
                </div>
            )}

            {/* Sub-navigation */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {subTabs.map(t => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => switchSubTab(t.id)}
                        style={{
                            padding: '8px 14px',
                            borderRadius: '8px',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: subTab === t.id ? '#2563eb' : 'rgba(255,255,255,0.05)',
                            color: subTab === t.id ? '#fff' : '#cbd5e1',
                            border: `1px solid ${subTab === t.id ? '#3b82f6' : 'rgba(255,255,255,0.08)'}`,
                        }}
                    >
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            {/* ── TAB 1: PERSONAL & SUMMARY ── */}
            {subTab === 'personal' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="form-section">
                        <h4 className="section-label">Personal Information</h4>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>Full Name</label>
                                <input type="text" value={draft.personal.name} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, name: e.target.value } })} />
                            </div>
                            <div className="form-group w-50">
                                <label>Professional Title</label>
                                <input type="text" value={draft.personal.title} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, title: e.target.value } })} />
                            </div>
                        </div>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>Email</label>
                                <input type="email" value={draft.personal.email} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, email: e.target.value } })} />
                            </div>
                            <div className="form-group w-50">
                                <label>Phone</label>
                                <input type="text" value={draft.personal.phone} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, phone: e.target.value } })} />
                            </div>
                        </div>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>Location</label>
                                <input type="text" value={draft.personal.location} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, location: e.target.value } })} />
                            </div>
                            <div className="form-group w-50">
                                <label>Avatar URL</label>
                                <input type="text" value={draft.personal.avatarUrl} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, avatarUrl: e.target.value } })} />
                            </div>
                        </div>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>LinkedIn URL</label>
                                <input type="url" value={draft.personal.linkedin} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, linkedin: e.target.value } })} />
                            </div>
                            <div className="form-group w-50">
                                <label>GitHub URL</label>
                                <input type="url" value={draft.personal.github} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, github: e.target.value } })} />
                            </div>
                        </div>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>Portfolio URL</label>
                                <input type="url" value={draft.personal.portfolio || ''} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, portfolio: e.target.value } })} />
                            </div>
                            <div className="form-group w-50">
                                <label>Google Scholar URL</label>
                                <input type="url" value={draft.personal.scholar || ''} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, scholar: e.target.value } })} />
                            </div>
                        </div>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>ORCID URL</label>
                                <input type="url" value={draft.personal.orcid || ''} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, orcid: e.target.value } })} />
                            </div>
                            <div className="form-group w-50">
                                <label>ResearchGate URL</label>
                                <input type="url" value={draft.personal.researchgate || ''} onChange={e => setDraft({ ...draft, personal: { ...draft.personal, researchgate: e.target.value } })} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Header Specialization Tags (comma-separated)</label>
                            <input
                                type="text"
                                value={draft.personal.tags.join(', ')}
                                onChange={e => setDraft({ ...draft, personal: { ...draft.personal, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) } })}
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h4 className="section-label">Professional Summary</h4>
                        <div className="form-group">
                            <textarea rows={5} value={draft.summary} onChange={e => setDraft({ ...draft, summary: e.target.value })} />
                        </div>
                    </div>

                    <div className="form-section">
                        <h4 className="section-label">Research Interests & Career Focus (one per line)</h4>
                        <div className="flex-group">
                            <div className="form-group w-50">
                                <label>Research Interests</label>
                                <textarea
                                    rows={6}
                                    value={draft.researchInterests.join('\n')}
                                    onChange={e => setDraft({ ...draft, researchInterests: e.target.value.split('\n').map(s => s.trim()).filter(Boolean) })}
                                />
                            </div>
                            <div className="form-group w-50">
                                <label>Career Focus</label>
                                <textarea
                                    rows={6}
                                    value={draft.careerFocus.join('\n')}
                                    onChange={e => setDraft({ ...draft, careerFocus: e.target.value.split('\n').map(s => s.trim()).filter(Boolean) })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>Languages</h4>
                            <button type="button" className="btn btn-secondary" onClick={() => setDraft({ ...draft, languages: [...draft.languages, { name: '', proficiency: '' }] })}>
                                <Plus size={14} /> Add Language
                            </button>
                        </div>
                        {draft.languages.map((lang, idx) => (
                            <div key={idx} className="flex-group" style={{ alignItems: 'flex-end', marginBottom: '10px' }}>
                                <div className="form-group w-50">
                                    <label>Language</label>
                                    <input type="text" value={lang.name} onChange={e => {
                                        const next = [...draft.languages];
                                        next[idx] = { ...next[idx], name: e.target.value };
                                        setDraft({ ...draft, languages: next });
                                    }} />
                                </div>
                                <div className="form-group w-50">
                                    <label>Proficiency</label>
                                    <input type="text" value={lang.proficiency} onChange={e => {
                                        const next = [...draft.languages];
                                        next[idx] = { ...next[idx], proficiency: e.target.value };
                                        setDraft({ ...draft, languages: next });
                                    }} />
                                </div>
                                <ReorderControls
                                    index={idx}
                                    length={draft.languages.length}
                                    onMove={dir => setDraft({ ...draft, languages: moveItem(draft.languages, idx, dir) })}
                                    onDelete={() => setDraft({ ...draft, languages: draft.languages.filter((_, i) => i !== idx) })}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── TAB 2: KEY ACHIEVEMENTS ── */}
            {subTab === 'achievements' && (
                <div className="form-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h4 className="section-label" style={{ margin: 0 }}>Key Achievements ({draft.keyAchievements.length})</h4>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => setDraft({ ...draft, keyAchievements: [...draft.keyAchievements, { label: '', text: '' }] })}
                        >
                            <Plus size={14} /> Add Achievement
                        </button>
                    </div>
                    {draft.keyAchievements.map((ach, idx) => (
                        <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Achievement #{idx + 1}</span>
                                <ReorderControls
                                    index={idx}
                                    length={draft.keyAchievements.length}
                                    onMove={dir => setDraft({ ...draft, keyAchievements: moveItem(draft.keyAchievements, idx, dir) })}
                                    onDelete={() => setDraft({ ...draft, keyAchievements: draft.keyAchievements.filter((_, i) => i !== idx) })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Label (e.g., Research, RAG &amp; Multi-Agent AI)</label>
                                <input
                                    type="text"
                                    value={ach.label || ''}
                                    onChange={e => {
                                        const next = [...draft.keyAchievements];
                                        next[idx] = { ...next[idx], label: e.target.value };
                                        setDraft({ ...draft, keyAchievements: next });
                                    }}
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    rows={2}
                                    value={ach.text}
                                    onChange={e => {
                                        const next = [...draft.keyAchievements];
                                        next[idx] = { ...next[idx], text: e.target.value };
                                        setDraft({ ...draft, keyAchievements: next });
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ── TAB 3: SKILLS & TOOLS ── */}
            {subTab === 'skills' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {(['skills', 'toolsAndPlatforms'] as const).map(field => (
                        <div key={field} className="form-section">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                                <h4 className="section-label" style={{ margin: 0 }}>
                                    {field === 'skills' ? 'Technical Skills' : 'Tools & Platforms'} ({draft[field].length})
                                </h4>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setDraft({ ...draft, [field]: [...draft[field], { category: '', items: [] }] })}
                                >
                                    <Plus size={14} /> Add Category
                                </button>
                            </div>
                            {draft[field].map((cat, idx) => (
                                <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '14px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Category #{idx + 1}</span>
                                        <ReorderControls
                                            index={idx}
                                            length={draft[field].length}
                                            onMove={dir => setDraft({ ...draft, [field]: moveItem(draft[field], idx, dir) })}
                                            onDelete={() => setDraft({ ...draft, [field]: draft[field].filter((_, i) => i !== idx) })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Category Name</label>
                                        <input
                                            type="text"
                                            value={cat.category}
                                            onChange={e => {
                                                const next = [...draft[field]];
                                                next[idx] = { ...next[idx], category: e.target.value };
                                                setDraft({ ...draft, [field]: next });
                                            }}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Items (comma-separated)</label>
                                        <input
                                            type="text"
                                            value={cat.items.join(', ')}
                                            onChange={e => {
                                                const next = [...draft[field]];
                                                next[idx] = { ...next[idx], items: e.target.value.split(',').map(s => s.trim()).filter(Boolean) };
                                                setDraft({ ...draft, [field]: next });
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            )}

            {/* ── TAB 4: EXPERIENCE & EDUCATION ── */}
            {subTab === 'experience' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>Professional Experience ({draft.experience.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, experience: [...draft.experience, { role: '', company: '', location: '', period: '', points: [] }] })}
                            >
                                <Plus size={14} /> Add Experience
                            </button>
                        </div>
                        {draft.experience.map((exp, idx) => (
                            <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Role #{idx + 1}</span>
                                    <ReorderControls
                                        index={idx}
                                        length={draft.experience.length}
                                        onMove={dir => setDraft({ ...draft, experience: moveItem(draft.experience, idx, dir) })}
                                        onDelete={() => setDraft({ ...draft, experience: draft.experience.filter((_, i) => i !== idx) })}
                                    />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Role</label>
                                        <input type="text" value={exp.role} onChange={e => {
                                            const next = [...draft.experience];
                                            next[idx] = { ...next[idx], role: e.target.value };
                                            setDraft({ ...draft, experience: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Company</label>
                                        <input type="text" value={exp.company} onChange={e => {
                                            const next = [...draft.experience];
                                            next[idx] = { ...next[idx], company: e.target.value };
                                            setDraft({ ...draft, experience: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Location</label>
                                        <input type="text" value={exp.location} onChange={e => {
                                            const next = [...draft.experience];
                                            next[idx] = { ...next[idx], location: e.target.value };
                                            setDraft({ ...draft, experience: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Period</label>
                                        <input type="text" value={exp.period} onChange={e => {
                                            const next = [...draft.experience];
                                            next[idx] = { ...next[idx], period: e.target.value };
                                            setDraft({ ...draft, experience: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Bullet Points (one per line)</label>
                                    <textarea rows={4} value={exp.points.join('\n')} onChange={e => {
                                        const next = [...draft.experience];
                                        next[idx] = { ...next[idx], points: e.target.value.split('\n').map(s => s.trim()).filter(Boolean) };
                                        setDraft({ ...draft, experience: next });
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>Education ({draft.education.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, education: [...draft.education, { degree: '', institution: '', period: '', details: '', result: '' }] })}
                            >
                                <Plus size={14} /> Add Education
                            </button>
                        </div>
                        {draft.education.map((edu, idx) => (
                            <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Education #{idx + 1}</span>
                                    <ReorderControls
                                        index={idx}
                                        length={draft.education.length}
                                        onMove={dir => setDraft({ ...draft, education: moveItem(draft.education, idx, dir) })}
                                        onDelete={() => setDraft({ ...draft, education: draft.education.filter((_, i) => i !== idx) })}
                                    />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Degree</label>
                                        <input type="text" value={edu.degree} onChange={e => {
                                            const next = [...draft.education];
                                            next[idx] = { ...next[idx], degree: e.target.value };
                                            setDraft({ ...draft, education: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Institution</label>
                                        <input type="text" value={edu.institution} onChange={e => {
                                            const next = [...draft.education];
                                            next[idx] = { ...next[idx], institution: e.target.value };
                                            setDraft({ ...draft, education: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Period</label>
                                        <input type="text" value={edu.period} onChange={e => {
                                            const next = [...draft.education];
                                            next[idx] = { ...next[idx], period: e.target.value };
                                            setDraft({ ...draft, education: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Result / CGPA</label>
                                        <input type="text" value={edu.result || ''} onChange={e => {
                                            const next = [...draft.education];
                                            next[idx] = { ...next[idx], result: e.target.value };
                                            setDraft({ ...draft, education: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Major / Details</label>
                                    <input type="text" value={edu.details} onChange={e => {
                                        const next = [...draft.education];
                                        next[idx] = { ...next[idx], details: e.target.value };
                                        setDraft({ ...draft, education: next });
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>Memberships ({draft.memberships.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, memberships: [...draft.memberships, { title: '', organization: '', location: '', period: '', description: '' }] })}
                            >
                                <Plus size={14} /> Add Membership
                            </button>
                        </div>
                        {draft.memberships.map((mem, idx) => (
                            <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Membership #{idx + 1}</span>
                                    <ReorderControls
                                        index={idx}
                                        length={draft.memberships.length}
                                        onMove={dir => setDraft({ ...draft, memberships: moveItem(draft.memberships, idx, dir) })}
                                        onDelete={() => setDraft({ ...draft, memberships: draft.memberships.filter((_, i) => i !== idx) })}
                                    />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Title</label>
                                        <input type="text" value={mem.title} onChange={e => {
                                            const next = [...draft.memberships];
                                            next[idx] = { ...next[idx], title: e.target.value };
                                            setDraft({ ...draft, memberships: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Organization</label>
                                        <input type="text" value={mem.organization} onChange={e => {
                                            const next = [...draft.memberships];
                                            next[idx] = { ...next[idx], organization: e.target.value };
                                            setDraft({ ...draft, memberships: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Location</label>
                                        <input type="text" value={mem.location} onChange={e => {
                                            const next = [...draft.memberships];
                                            next[idx] = { ...next[idx], location: e.target.value };
                                            setDraft({ ...draft, memberships: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Period</label>
                                        <input type="text" value={mem.period} onChange={e => {
                                            const next = [...draft.memberships];
                                            next[idx] = { ...next[idx], period: e.target.value };
                                            setDraft({ ...draft, memberships: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea rows={2} value={mem.description} onChange={e => {
                                        const next = [...draft.memberships];
                                        next[idx] = { ...next[idx], description: e.target.value };
                                        setDraft({ ...draft, memberships: next });
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── TAB 5: PROJECTS & PAPERS ── */}
            {subTab === 'projects' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>CV Projects ({draft.projects.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, projects: [...draft.projects, { title: '', subtitle: '', description: '', points: [], tech: [], githubUrl: '', liveUrl: '' }] })}
                            >
                                <Plus size={14} /> Add Project
                            </button>
                        </div>
                        {draft.projects.map((proj, idx) => (
                            <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Project #{idx + 1}</span>
                                    <ReorderControls
                                        index={idx}
                                        length={draft.projects.length}
                                        onMove={dir => setDraft({ ...draft, projects: moveItem(draft.projects, idx, dir) })}
                                        onDelete={() => setDraft({ ...draft, projects: draft.projects.filter((_, i) => i !== idx) })}
                                    />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Title</label>
                                        <input type="text" value={proj.title} onChange={e => {
                                            const next = [...draft.projects];
                                            next[idx] = { ...next[idx], title: e.target.value };
                                            setDraft({ ...draft, projects: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Subtitle</label>
                                        <input type="text" value={proj.subtitle} onChange={e => {
                                            const next = [...draft.projects];
                                            next[idx] = { ...next[idx], subtitle: e.target.value };
                                            setDraft({ ...draft, projects: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Points (one per line)</label>
                                    <textarea rows={3} value={proj.points.join('\n')} onChange={e => {
                                        const next = [...draft.projects];
                                        next[idx] = { ...next[idx], points: e.target.value.split('\n').map(s => s.trim()).filter(Boolean) };
                                        setDraft({ ...draft, projects: next });
                                    }} />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>GitHub URL</label>
                                        <input type="url" value={proj.githubUrl || ''} onChange={e => {
                                            const next = [...draft.projects];
                                            next[idx] = { ...next[idx], githubUrl: e.target.value };
                                            setDraft({ ...draft, projects: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Live Demo URL</label>
                                        <input type="url" value={proj.liveUrl || ''} onChange={e => {
                                            const next = [...draft.projects];
                                            next[idx] = { ...next[idx], liveUrl: e.target.value };
                                            setDraft({ ...draft, projects: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Tech Stack (comma-separated)</label>
                                    <input type="text" value={proj.tech.join(', ')} onChange={e => {
                                        const next = [...draft.projects];
                                        next[idx] = { ...next[idx], tech: e.target.value.split(',').map(s => s.trim()).filter(Boolean) };
                                        setDraft({ ...draft, projects: next });
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>CV Publications ({draft.publications.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, publications: [...draft.publications, { title: '', authors: '', year: '', conference: '', doi: '', url: '' }] })}
                            >
                                <Plus size={14} /> Add Publication
                            </button>
                        </div>
                        {draft.publications.map((pub, idx) => (
                            <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Publication #{idx + 1}</span>
                                    <ReorderControls
                                        index={idx}
                                        length={draft.publications.length}
                                        onMove={dir => setDraft({ ...draft, publications: moveItem(draft.publications, idx, dir) })}
                                        onDelete={() => setDraft({ ...draft, publications: draft.publications.filter((_, i) => i !== idx) })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Title</label>
                                    <input type="text" value={pub.title} onChange={e => {
                                        const next = [...draft.publications];
                                        next[idx] = { ...next[idx], title: e.target.value };
                                        setDraft({ ...draft, publications: next });
                                    }} />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Authors</label>
                                        <input type="text" value={pub.authors || ''} onChange={e => {
                                            const next = [...draft.publications];
                                            next[idx] = { ...next[idx], authors: e.target.value };
                                            setDraft({ ...draft, publications: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Year</label>
                                        <input type="text" value={pub.year} onChange={e => {
                                            const next = [...draft.publications];
                                            next[idx] = { ...next[idx], year: e.target.value };
                                            setDraft({ ...draft, publications: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Venue / Conference</label>
                                        <input type="text" value={pub.conference} onChange={e => {
                                            const next = [...draft.publications];
                                            next[idx] = { ...next[idx], conference: e.target.value };
                                            setDraft({ ...draft, publications: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>URL</label>
                                        <input type="url" value={pub.url || ''} onChange={e => {
                                            const next = [...draft.publications];
                                            next[idx] = { ...next[idx], url: e.target.value };
                                            setDraft({ ...draft, publications: next });
                                        }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── TAB 6: CERTS, REFS & PROFILES ── */}
            {subTab === 'extras' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="form-section">
                        <h4 className="section-label">Certification Summary Lines (one per line)</h4>
                        <textarea
                            rows={5}
                            value={draft.certifications.join('\n')}
                            onChange={e => setDraft({ ...draft, certifications: e.target.value.split('\n').map(s => s.trim()).filter(Boolean) })}
                        />
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>Competitions &amp; Olympiads ({draft.competitions.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, competitions: [...draft.competitions, { title: '', organizer: '', year: '' }] })}
                            >
                                <Plus size={14} /> Add Competition
                            </button>
                        </div>
                        {draft.competitions.map((comp, idx) => (
                            <div key={idx} className="flex-group" style={{ alignItems: 'flex-end', marginBottom: '10px' }}>
                                <div className="form-group" style={{ flex: 2 }}>
                                    <label>Title</label>
                                    <input type="text" value={comp.title} onChange={e => {
                                        const next = [...draft.competitions];
                                        next[idx] = { ...next[idx], title: e.target.value };
                                        setDraft({ ...draft, competitions: next });
                                    }} />
                                </div>
                                <div className="form-group" style={{ flex: 2 }}>
                                    <label>Organizer</label>
                                    <input type="text" value={comp.organizer} onChange={e => {
                                        const next = [...draft.competitions];
                                        next[idx] = { ...next[idx], organizer: e.target.value };
                                        setDraft({ ...draft, competitions: next });
                                    }} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Year</label>
                                    <input type="text" value={comp.year} onChange={e => {
                                        const next = [...draft.competitions];
                                        next[idx] = { ...next[idx], year: e.target.value };
                                        setDraft({ ...draft, competitions: next });
                                    }} />
                                </div>
                                <ReorderControls
                                    index={idx}
                                    length={draft.competitions.length}
                                    onMove={dir => setDraft({ ...draft, competitions: moveItem(draft.competitions, idx, dir) })}
                                    onDelete={() => setDraft({ ...draft, competitions: draft.competitions.filter((_, i) => i !== idx) })}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>Online Profiles ({draft.profiles.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, profiles: [...draft.profiles, { label: '', url: '', text: '' }] })}
                            >
                                <Plus size={14} /> Add Profile
                            </button>
                        </div>
                        {draft.profiles.map((prof, idx) => (
                            <div key={idx} className="flex-group" style={{ alignItems: 'flex-end', marginBottom: '10px' }}>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Label</label>
                                    <input type="text" value={prof.label} onChange={e => {
                                        const next = [...draft.profiles];
                                        next[idx] = { ...next[idx], label: e.target.value };
                                        setDraft({ ...draft, profiles: next });
                                    }} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                    <label>Display Text</label>
                                    <input type="text" value={prof.text} onChange={e => {
                                        const next = [...draft.profiles];
                                        next[idx] = { ...next[idx], text: e.target.value };
                                        setDraft({ ...draft, profiles: next });
                                    }} />
                                </div>
                                <div className="form-group" style={{ flex: 2 }}>
                                    <label>URL</label>
                                    <input type="url" value={prof.url} onChange={e => {
                                        const next = [...draft.profiles];
                                        next[idx] = { ...next[idx], url: e.target.value };
                                        setDraft({ ...draft, profiles: next });
                                    }} />
                                </div>
                                <ReorderControls
                                    index={idx}
                                    length={draft.profiles.length}
                                    onMove={dir => setDraft({ ...draft, profiles: moveItem(draft.profiles, idx, dir) })}
                                    onDelete={() => setDraft({ ...draft, profiles: draft.profiles.filter((_, i) => i !== idx) })}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="form-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h4 className="section-label" style={{ margin: 0 }}>References ({draft.references.length})</h4>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setDraft({ ...draft, references: [...draft.references, { label: '', name: '', affiliation: '', role: '', email: '' }] })}
                            >
                                <Plus size={14} /> Add Reference
                            </button>
                        </div>
                        {draft.references.map((refItem, idx) => (
                            <div key={idx} className="dashboard-card" style={{ marginBottom: '12px', padding: '14px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8' }}>Reference #{idx + 1}</span>
                                    <ReorderControls
                                        index={idx}
                                        length={draft.references.length}
                                        onMove={dir => setDraft({ ...draft, references: moveItem(draft.references, idx, dir) })}
                                        onDelete={() => setDraft({ ...draft, references: draft.references.filter((_, i) => i !== idx) })}
                                    />
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Label</label>
                                        <input type="text" value={refItem.label} onChange={e => {
                                            const next = [...draft.references];
                                            next[idx] = { ...next[idx], label: e.target.value };
                                            setDraft({ ...draft, references: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Name</label>
                                        <input type="text" value={refItem.name} onChange={e => {
                                            const next = [...draft.references];
                                            next[idx] = { ...next[idx], name: e.target.value };
                                            setDraft({ ...draft, references: next });
                                        }} />
                                    </div>
                                </div>
                                <div className="flex-group">
                                    <div className="form-group w-50">
                                        <label>Affiliation</label>
                                        <input type="text" value={refItem.affiliation} onChange={e => {
                                            const next = [...draft.references];
                                            next[idx] = { ...next[idx], affiliation: e.target.value };
                                            setDraft({ ...draft, references: next });
                                        }} />
                                    </div>
                                    <div className="form-group w-50">
                                        <label>Email</label>
                                        <input type="email" value={refItem.email} onChange={e => {
                                            const next = [...draft.references];
                                            next[idx] = { ...next[idx], email: e.target.value };
                                            setDraft({ ...draft, references: next });
                                        }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── TAB 7: RAW JSON EDITOR ── */}
            {subTab === 'json' && (
                <div className="form-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <h4 className="section-label" style={{ margin: 0 }}>Validated Raw JSON Editor (Power User)</h4>
                        <button type="button" onClick={handleApplyJson} className="btn btn-secondary">
                            Validate &amp; Apply to Draft
                        </button>
                    </div>
                    {jsonError && (
                        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(244,63,94,0.12)', border: '1px solid rgba(244,63,94,0.3)', color: '#fb7185', marginBottom: '12px', fontSize: '0.84rem' }}>
                            {jsonError}
                        </div>
                    )}
                    <textarea
                        rows={24}
                        value={rawJson}
                        onChange={e => {
                            setRawJson(e.target.value);
                            setJsonError(null);
                        }}
                        style={{ fontFamily: 'monospace', fontSize: '0.82rem', lineHeight: 1.5 }}
                    />
                </div>
            )}
        </div>
    );
};

export default CVEditor;
