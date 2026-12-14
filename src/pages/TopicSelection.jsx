import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, PlayCircle, BookOpen, ChevronRight, Star, Youtube, FileText } from 'lucide-react';
import { learningData } from '../data/learningData';

function TopicSelection() {
    const { subjectId } = useParams();
    const subjectContent = learningData[subjectId];
    const topics = subjectContent?.topics || [];
    const roadmap = subjectContent?.roadmap || [];
    const subjectInfo = learningData.subjects.find(s => s.id === subjectId);

    // Fallback if subjectInfo not found
    const subjectName = subjectInfo?.name || subjectId?.toUpperCase();
    const subjectColor = subjectInfo?.color || 'var(--primary)';

    return (
        <div className="section">
            <div className="container">
                <Link to="/subjects" className="inline-flex items-center gap-2 text-text-muted hover:text-white mb-10 transition-colors group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Subjects</span>
                </Link>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Roadmap / Topics List */}
                    <div className="flex-1">
                        <div className="mb-12 animate-fade-in">
                            <h1 className="mb-3">{subjectName} Curriculum</h1>
                            <p className="text-text-muted">Master {subjectName} step-by-step with our elite curriculum.</p>
                        </div>

                        {subjectId === 'dsa' && roadmap.length > 0 ? (
                            <div className="roadmap-container space-y-6">
                                {roadmap.map((node, i) => (
                                    <div key={node.id} className="relative animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                                        {/* Connecting Line */}
                                        {i !== roadmap.length - 1 && (
                                            <div className="absolute left-[31px] top-[64px] w-[2px] h-[calc(100%-40px)] bg-glass-border"></div>
                                        )}

                                        <div className="flex gap-6 items-start">
                                            <div className="logo-icon shrink-0" style={{
                                                width: '64px',
                                                height: '64px',
                                                background: i === 0 ? `linear-gradient(135deg, ${subjectColor}, #000)` : 'var(--glass)',
                                                border: '1px solid var(--glass-border)'
                                            }}>
                                                <span className="font-bold text-xl">{i + 1}</span>
                                            </div>

                                            <div className="card flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4 p-6">
                                                <div>
                                                    <h3 className="mb-2">{node.name}</h3>
                                                    <span className={`btn px-3 py-1 text-xs`} style={{
                                                        background: 'var(--glass)',
                                                        border: '1px solid var(--glass-border)',
                                                        pointerEvents: 'none'
                                                    }}>
                                                        {node.level}
                                                    </span>
                                                </div>
                                                <Link to={`/subjects/${subjectId}/${node.id}`} className="btn btn-primary">
                                                    Explore Topic
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {topics.map((topic, i) => (
                                    <Link
                                        key={topic.id}
                                        to={`/subjects/${subjectId}/${topic.id}`}
                                        className="card flex items-center justify-between p-6 animate-fade-in group"
                                        style={{ animationDelay: `${i * 100}ms` }}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-glass flex items-center justify-center text-text-muted group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                                                <PlayCircle size={24} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold group-hover:text-primary transition-colors">{topic.name}</h4>
                                                <span className="text-xs text-text-muted">{topic.difficulty}</span>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-text-muted group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                ))}
                            </div>
                        )}

                        {topics.length === 0 && roadmap.length === 0 && (
                            <div className="glass-panel p-16 text-center rounded-[2rem]">
                                <BookOpen size={64} className="mx-auto text-text-muted mb-6" />
                                <h3>Coming Soon</h3>
                                <p className="text-text-muted mt-2">Our engineers are working hard to bring you the best content.</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar Stats */}
                    <div className="lg:w-[350px]">
                        <div className="sticky top-24 space-y-6">
                            <div className="card border-primary/20 shadow-glow">
                                <h3 className="mb-6 flex items-center gap-2">
                                    <Star className="text-accent" size={20} />
                                    Your Progress
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span>Completion</span>
                                            <span>24%</span>
                                        </div>
                                        <div className="w-full h-2 bg-glass rounded-full overflow-hidden">
                                            <div className="h-full bg-primary" style={{ width: '24%' }}></div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-glass rounded-xl border border-glass-border">
                                            <div className="text-2xl font-bold">12</div>
                                            <div className="text-xs text-text-muted">Topics Done</div>
                                        </div>
                                        <div className="text-center p-4 bg-glass rounded-xl border border-glass-border">
                                            <div className="text-2xl font-bold">4</div>
                                            <div className="text-xs text-text-muted">Quizzes</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card">
                                <h4 className="mb-4">Quick Links</h4>
                                <div className="space-y-2">
                                    <a href="#" className="nav-link-item justify-between">
                                        <span className="flex items-center gap-2"><Youtube size={16} /> Video Library</span>
                                        <ChevronRight size={14} />
                                    </a>
                                    <a href="#" className="nav-link-item justify-between">
                                        <span className="flex items-center gap-2"><FileText size={16} /> PDF Resources</span>
                                        <ChevronRight size={14} />
                                    </a>
                                    <Link to={`/quiz/${topics[0]?.id || 'arrays'}`} className="nav-link-item justify-between">
                                        <span className="flex items-center gap-2"><Star size={16} /> Master Quiz</span>
                                        <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TopicSelection;
