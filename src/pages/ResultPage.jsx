import { useSearchParams, Link, useParams } from 'react-router-dom';
import { CheckCircle2, Trophy, BarChart3, RotateCcw, LayoutDashboard, ChevronDown, Star, Zap, Target } from 'lucide-react';
import { useState } from 'react';

function ResultPage() {
    const { topicId } = useParams();
    const [searchParams] = useSearchParams();
    const score = parseInt(searchParams.get('score')) || 0;
    const total = parseInt(searchParams.get('total')) || 1;
    const percentage = Math.round((score / total) * 100);

    const [expanded, setExpanded] = useState(null);

    const getRank = (pct) => {
        if (pct >= 90) return { label: 'ELITE', color: 'var(--accent)' };
        if (pct >= 70) return { label: 'ADVANCED', color: 'var(--primary)' };
        if (pct >= 50) return { label: 'COMPETENT', color: 'var(--secondary)' };
        return { label: 'NOVICE', color: 'var(--text-muted)' };
    };

    const rank = getRank(percentage);

    return (
        <div className="section min-h-screen flex items-center">
            <div className="container max-w-4xl">
                <div className="text-center mb-12 animate-fade-in">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 border border-primary/20 shadow-glow">
                        <Trophy size={48} className="text-primary" />
                    </div>
                    <h1 className="mb-2">Assessment Results</h1>
                    <p className="text-text-muted">Protocol {topicId.toUpperCase()} completed with {rank.label} rank.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="card text-center p-8 animate-fade-in delay-100 flex flex-col items-center border-primary/20 bg-primary/5 shadow-glow">
                        <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="58" stroke="var(--glass-border)" strokeWidth="8" fill="transparent" />
                                <circle cx="64" cy="64" r="58" stroke="var(--primary)" strokeWidth="8" fill="transparent"
                                    strokeDasharray={364}
                                    strokeDashoffset={364 - (364 * percentage) / 100}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 ease-out"
                                />
                            </svg>
                            <span className="absolute text-4xl font-bold">{percentage}%</span>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Accuracy</span>
                    </div>

                    <div className="card text-center p-8 animate-fade-in delay-200 border-secondary/20 bg-secondary/5">
                        <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6 text-secondary">
                            <Zap size={24} />
                        </div>
                        <div className="text-5xl font-bold mb-2">+{score * 15}</div>
                        <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Neural XP</span>
                    </div>

                    <div className="card text-center p-8 animate-fade-in delay-300 border-accent/20 bg-accent/5">
                        <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 text-accent">
                            <Target size={24} />
                        </div>
                        <div className="text-5xl font-bold mb-2">{score}/{total}</div>
                        <span className="text-xs font-bold uppercase tracking-widest text-text-muted">Correct Ops</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    <Link to={`/quiz/${topicId}`} className="btn btn-outline py-4 flex items-center justify-center gap-3 group">
                        <RotateCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                        Re-initialize Assessment
                    </Link>
                    <Link to="/subjects" className="btn btn-primary py-4 flex items-center justify-center gap-3">
                        <LayoutDashboard size={20} />
                        Return to Hub
                    </Link>
                </div>

                <div className="glass-panel p-8 rounded-[2rem] border-primary/10">
                    <h3 className="mb-8 flex items-center gap-3">
                        <BarChart3 className="text-primary" size={24} />
                        Performance Breakdown
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-glass rounded-xl border border-glass-border">
                            <div className="flex items-center gap-3">
                                <Star size={16} className="text-accent" />
                                <span className="font-medium">Curriculum Rank</span>
                            </div>
                            <span className={`font-bold`} style={{ color: rank.color }}>{rank.label}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-glass rounded-xl border border-glass-border">
                            <div className="flex items-center gap-3">
                                <Zap size={16} className="text-secondary" />
                                <span className="font-medium">Speed Multiplier</span>
                            </div>
                            <span className="font-bold text-secondary">1.2x</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ResultPage;
