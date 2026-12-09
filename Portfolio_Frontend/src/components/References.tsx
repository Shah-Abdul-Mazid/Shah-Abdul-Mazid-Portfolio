import { useState } from 'react';
import { Building2, Check, Copy, Mail, Phone, Users } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const getInitials = (name: string) => {
    const parts = (name || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'RF';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const References = ({ addToRefs }: { addToRefs: (el: HTMLElement | null) => void }) => {
    const { data, isLoading } = usePortfolio();
    const references = data.references || [];
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const rawTitle = data.sections?.references?.title?.trim() || 'Professional References';
    const titleWords = rawTitle.split(/\s+/);
    const lastWord = titleWords.pop() || '';
    const leadingTitle = titleWords.join(' ');
    const subtitle = data.sections?.references?.subtitle?.trim() || 'Recommendations';

    const handleCopyEmail = async (email: string, index: number) => {
        if (!email) return;
        try {
            await navigator.clipboard.writeText(email);
            setCopiedIndex(index);
            setTimeout(() => {
                setCopiedIndex((prev) => (prev === index ? null : prev));
            }, 2000);
        } catch {
            // Fallback for older browsers / restricted clipboard contexts
            const textarea = document.createElement('textarea');
            textarea.value = email;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            setCopiedIndex(index);
            setTimeout(() => {
                setCopiedIndex((prev) => (prev === index ? null : prev));
            }, 2000);
        }
    };

    return (
        <section id="references" className="section alt-bg references-section">
            <div className="container">
                <div className="section-title fade-in" ref={addToRefs}>
                    <span className="subtitle">{subtitle}</span>
                    <h2>
                        {leadingTitle ? `${leadingTitle} ` : ''}
                        <span className="gradient-text">{lastWord}</span>
                    </h2>
                    <p className="references-tagline">
                        Recommendations &amp; endorsements from mentors, peers, and colleagues
                    </p>
                </div>

                {isLoading ? (
                    <div className="references-grid" aria-busy="true" aria-label="Loading references">
                        {[0, 1, 2].map((skeletonIdx) => (
                            <div key={skeletonIdx} className="reference-card reference-skeleton">
                                <div className="skeleton-header">
                                    <div className="skeleton-avatar" />
                                    <div className="skeleton-lines">
                                        <div className="skeleton-line lg" />
                                        <div className="skeleton-line md" />
                                        <div className="skeleton-line sm" />
                                    </div>
                                </div>
                                <div className="skeleton-divider" />
                                <div className="skeleton-line full" />
                                <div className="skeleton-line md" />
                            </div>
                        ))}
                    </div>
                ) : references.length === 0 ? (
                    <div className="references-empty-card fade-in" ref={addToRefs}>
                        <div className="empty-icon-wrap">
                            <Users size={28} />
                        </div>
                        <h3>No References Listed Yet</h3>
                        <p>
                            Professional references and endorsements will appear here once configured.
                        </p>
                    </div>
                ) : (
                    <div className="references-grid">
                        {references.map((item, index) => {
                            const isCopied = copiedIndex === index;
                            const phone = item.phone?.trim();
                            const email = item.email?.trim();

                            return (
                                <article
                                    key={`${item.name}-${index}`}
                                    className="reference-card fade-in"
                                    ref={addToRefs}
                                >
                                    <div className="ref-card-accent" aria-hidden="true" />
                                    <div className="ref-card-top">
                                        <div className="ref-avatar" aria-hidden="true">
                                            {getInitials(item.name)}
                                        </div>
                                        <div className="ref-identity">
                                            <h3>{item.name}</h3>
                                            {item.title && <p className="ref-title">{item.title}</p>}
                                            {item.company && (
                                                <p className="ref-company">
                                                    <Building2 size={14} aria-hidden="true" />
                                                    <span>{item.company}</span>
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {item.relation && (
                                        <div className="ref-relation-row">
                                            <span className="ref-relation-badge">
                                                <span className="badge-dot" aria-hidden="true" />
                                                Relation: {item.relation}
                                            </span>
                                        </div>
                                    )}

                                    <div className="ref-contact">
                                        {email && (
                                            <div className="ref-contact-row">
                                                <a
                                                    href={`mailto:${email}`}
                                                    className="ref-link"
                                                    title={`Email ${item.name}`}
                                                >
                                                    <span className="ref-link-icon">
                                                        <Mail size={15} aria-hidden="true" />
                                                    </span>
                                                    <span className="ref-link-text">{email}</span>
                                                </a>
                                                <button
                                                    type="button"
                                                    className={`ref-copy-btn ${isCopied ? 'copied' : ''}`}
                                                    onClick={() => handleCopyEmail(email, index)}
                                                    aria-label={isCopied ? 'Email copied' : `Copy email ${email}`}
                                                    title={isCopied ? 'Copied!' : 'Copy email'}
                                                >
                                                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                                                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                                                </button>
                                            </div>
                                        )}

                                        {phone && (
                                            <div className="ref-contact-row">
                                                <a
                                                    href={`tel:${phone}`}
                                                    className="ref-link"
                                                    title={`Call ${item.name}`}
                                                >
                                                    <span className="ref-link-icon">
                                                        <Phone size={15} aria-hidden="true" />
                                                    </span>
                                                    <span className="ref-link-text">{phone}</span>
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>

            <style>{`
                .references-section {
                    padding-bottom: 100px;
                }

                .references-tagline {
                    margin-top: 12px;
                    font-size: 0.98rem;
                    color: var(--text-secondary);
                    max-width: 600px;
                    margin-left: auto;
                    margin-right: auto;
                    line-height: 1.6;
                }

                .references-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(310px, 440px));
                    justify-content: center;
                    gap: 28px;
                    margin-top: 24px;
                    width: 100%;
                }

                .reference-card {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                    padding: 26px 24px;
                    border-radius: 20px;
                    overflow: hidden;
                    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
                                border-color 0.3s ease,
                                box-shadow 0.3s ease;
                }

                .reference-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(56, 189, 248, 0.45) !important;
                    box-shadow: 0 18px 42px rgba(2, 132, 199, 0.16),
                                0 0 24px rgba(56, 189, 248, 0.12) !important;
                }

                .ref-card-accent {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 3px;
                    background: linear-gradient(90deg, rgba(56, 189, 248, 0.85), rgba(129, 140, 248, 0.85), rgba(217, 70, 239, 0.75));
                    opacity: 0.75;
                    transition: opacity 0.3s ease;
                }

                .reference-card:hover .ref-card-accent {
                    opacity: 1;
                }

                .ref-card-top {
                    display: flex;
                    align-items: flex-start;
                    gap: 14px;
                }

                .ref-avatar {
                    width: 50px;
                    height: 50px;
                    border-radius: 15px;
                    background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(129, 140, 248, 0.28));
                    border: 1px solid rgba(56, 189, 248, 0.38);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.05rem;
                    font-weight: 800;
                    letter-spacing: 0.04em;
                    color: #e0f2fe;
                    flex-shrink: 0;
                    box-shadow: 0 6px 20px rgba(56, 189, 248, 0.18);
                }

                html.light-mode .ref-avatar {
                    background: linear-gradient(135deg, rgba(2, 132, 199, 0.12), rgba(79, 70, 229, 0.14));
                    border-color: rgba(2, 132, 199, 0.35);
                    color: #0369a1;
                    box-shadow: 0 6px 16px rgba(2, 132, 199, 0.12);
                }

                .ref-identity {
                    flex: 1;
                    min-width: 0;
                }

                .ref-identity h3 {
                    font-size: clamp(0.98rem, 1.05vw, 1.04rem);
                    font-weight: 700;
                    letter-spacing: -0.015em;
                    color: var(--text-color);
                    margin-bottom: 4px;
                    line-height: 1.3;
                }

                .ref-title {
                    font-size: 0.9rem;
                    color: var(--primary);
                    font-weight: 600;
                    margin-bottom: 6px;
                    line-height: 1.4;
                }

                .ref-company {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.85rem;
                    color: var(--text-secondary);
                    font-weight: 500;
                    line-height: 1.4;
                }

                .ref-relation-row {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .ref-relation-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 5px 12px;
                    border-radius: 999px;
                    font-size: 0.76rem;
                    font-weight: 600;
                    letter-spacing: 0.03em;
                    color: #bae6fd;
                    background: rgba(56, 189, 248, 0.1);
                    border: 1px solid rgba(56, 189, 248, 0.25);
                }

                html.light-mode .ref-relation-badge {
                    color: #0369a1;
                    background: rgba(2, 132, 199, 0.08);
                    border-color: rgba(2, 132, 199, 0.24);
                }

                .badge-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: var(--primary);
                    box-shadow: 0 0 8px var(--primary);
                }

                .ref-contact {
                    margin-top: auto;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    padding-top: 16px;
                    border-top: 1px solid var(--border-color);
                }

                .ref-contact-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    min-width: 0;
                }

                .ref-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    color: var(--text-secondary);
                    text-decoration: none;
                    font-size: 0.86rem;
                    font-weight: 500;
                    min-width: 0;
                    transition: color 0.2s ease;
                }

                .ref-link:hover {
                    color: var(--primary);
                }

                .ref-link-icon {
                    width: 30px;
                    height: 30px;
                    border-radius: 8px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    color: var(--primary);
                    background: rgba(56, 189, 248, 0.1);
                    border: 1px solid rgba(56, 189, 248, 0.2);
                    transition: background 0.2s ease, border-color 0.2s ease;
                }

                .ref-link:hover .ref-link-icon {
                    background: rgba(56, 189, 248, 0.18);
                    border-color: rgba(56, 189, 248, 0.4);
                }

                .ref-link-text {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }

                .ref-copy-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    padding: 5px 10px;
                    border-radius: 8px;
                    border: 1px solid var(--border-color);
                    background: rgba(15, 23, 42, 0.5);
                    color: var(--text-secondary);
                    font-size: 0.74rem;
                    font-weight: 600;
                    cursor: pointer;
                    flex-shrink: 0;
                    transition: all 0.2s ease;
                }

                .ref-copy-btn:hover {
                    border-color: var(--primary);
                    color: var(--primary);
                    background: rgba(56, 189, 248, 0.1);
                }

                .ref-copy-btn.copied {
                    border-color: rgba(34, 197, 94, 0.5);
                    color: #4ade80;
                    background: rgba(34, 197, 94, 0.12);
                }

                html.light-mode .ref-copy-btn {
                    background: rgba(241, 245, 249, 0.9);
                }

                html.light-mode .ref-copy-btn.copied {
                    color: #15803d;
                }

                /* Empty state */
                .references-empty-card {
                    max-width: 480px;
                    margin: 24px auto 0;
                    padding: 40px 28px;
                    text-align: center;
                    border-radius: 20px;
                    background: var(--card-bg);
                    border: 1px solid var(--border-color);
                    box-shadow: var(--card-shadow);
                    backdrop-filter: blur(20px);
                }

                .empty-icon-wrap {
                    width: 56px;
                    height: 56px;
                    border-radius: 16px;
                    margin: 0 auto 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--primary);
                    background: rgba(56, 189, 248, 0.12);
                    border: 1px solid rgba(56, 189, 248, 0.28);
                }

                .references-empty-card h3 {
                    font-size: 1.15rem;
                    font-weight: 700;
                    color: var(--text-color);
                    margin-bottom: 8px;
                }

                .references-empty-card p {
                    font-size: 0.9rem;
                    color: var(--text-secondary);
                    line-height: 1.6;
                }

                /* Loading Skeleton */
                .reference-skeleton {
                    min-height: 230px;
                    pointer-events: none;
                }

                .skeleton-header {
                    display: flex;
                    align-items: flex-start;
                    gap: 16px;
                }

                .skeleton-avatar {
                    width: 54px;
                    height: 54px;
                    border-radius: 16px;
                    background: rgba(148, 163, 184, 0.16);
                    flex-shrink: 0;
                    animation: refPulse 1.5s ease-in-out infinite;
                }

                .skeleton-lines {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .skeleton-line {
                    height: 12px;
                    border-radius: 6px;
                    background: rgba(148, 163, 184, 0.16);
                    animation: refPulse 1.5s ease-in-out infinite;
                }

                .skeleton-line.lg { width: 70%; height: 16px; }
                .skeleton-line.md { width: 55%; }
                .skeleton-line.sm { width: 40%; }
                .skeleton-line.full { width: 90%; }

                .skeleton-divider {
                    height: 1px;
                    background: var(--border-color);
                    margin: 6px 0;
                }

                @keyframes refPulse {
                    0%, 100% { opacity: 0.55; }
                    50% { opacity: 0.95; }
                }

                @media (max-width: 768px) {
                    .references-grid {
                        grid-template-columns: 1fr;
                        gap: 20px;
                    }
                    .reference-card {
                        padding: 22px;
                    }
                }
            `}</style>
        </section>
    );
};

export default References;
