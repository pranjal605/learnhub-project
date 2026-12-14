import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Youtube, Clock, ExternalLink, Info, Code2, Sparkles, Star } from 'lucide-react';
import { resourcesData } from '../data/learningData';

function LearningResources() {
    const { subjectId, topicId } = useParams();

    // Get resources for the specific topic, fallback to a generator if empty
    let resources = resourcesData[topicId] || [];
    if (resources.length < 8) {
        const currentCount = resources.length;
        const additionalNeeded = 8 - currentCount;
        const creators = ['Gate Smashers', 'Neso Academy', 'Jenny\'s Lectures', 'Abdul Bari', 'Code With Harry', 'Apna College', 'TechDose', 'Kunal Kushwaha', 'Striver', 'Love Babbar'];
        const topicLabel = topicId.charAt(0).toUpperCase() + topicId.slice(1).replace('-', ' ');

        const additionalResources = Array(additionalNeeded).fill(null).map((_, i) => {
            const creator = creators[(currentCount + i) % creators.length];
            return {
                id: currentCount + i + 1,
                creator: creator,
                title: `${topicLabel} - ${creator} Masterclass`,
                difficulty: 'Intermediate',
                duration: 'Playlist',
                url: `https://www.youtube.com/results?search_query=${encodeURIComponent(creator + ' ' + topicLabel + ' playlist')}`
            };
        });
        resources = [...resources, ...additionalResources];
    }

    const topicName = topicId.charAt(0).toUpperCase() + topicId.slice(1).replace('-', ' ');

    return (
        <div className="section">
            <div className="container">
                <Link to={`/subjects/${subjectId}`} className="inline-flex items-center gap-2 text-text-muted hover:text-white mb-10 transition-colors group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Curriculum</span>
                </Link>

                <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
                    <div className="animate-fade-in">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-glass-border bg-glass mb-4 text-xs font-semibold uppercase tracking-wider">
                            <Sparkles size={12} className="text-secondary" />
                            Curated Library
                        </div>
                        <h1 className="mb-3">{topicName}</h1>
                        <p className="text-text-muted">Master this topic with hand-picked masterclasses from world-class educators.</p>
                    </div>

                    <div className="flex flex-wrap gap-4 animate-fade-in delay-100">
                        <Link to={`/practice/${subjectId}/${topicId}`} className="btn btn-outline px-8 py-3">
                            <Code2 size={20} /> Practice Now
                        </Link>
                        <Link to={`/quiz/${topicId}`} className="btn btn-primary px-8 py-3">
                            <Star size={20} /> Take Quiz
                        </Link>
                    </div>
                </div>

                <div className="glass-panel p-4 mb-10 border-secondary/20 flex items-center gap-4 animate-fade-in">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                        <Info size={20} />
                    </div>
                    <p className="text-sm">
                        <span className="font-bold">Neural Sync:</span> We've aggregated these resources based on community ratings and technical depth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resources.map((resource, i) => (
                        <div
                            key={resource.id}
                            className="card group animate-fade-in flex flex-col h-full"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            <div className="relative mb-6 rounded-[1.5rem] overflow-hidden aspect-video bg-bg-darker border border-glass-border">
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center text-white shadow-glow">
                                        <Youtube size={32} fill="currentColor" />
                                    </div>
                                </div>
                                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest border border-white/10">
                                    {resource.duration}
                                </div>
                                <div className="w-full h-full flex items-center justify-center opacity-20 grayscale">
                                    <span className="font-bold text-lg">{resource.creator}</span>
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-xs font-bold text-primary px-2 py-0.5 rounded bg-primary/10">
                                        {resource.difficulty}
                                    </span>
                                    <span className="text-xs text-text-muted">•</span>
                                    <span className="text-xs text-text-muted font-medium">{resource.creator}</span>
                                </div>
                                <h4 className="mb-6 line-clamp-2 group-hover:text-primary transition-colors flex-1">
                                    {resource.title}
                                </h4>
                                <a
                                    href={resource.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline w-full py-2 flex items-center justify-center gap-2 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white"
                                >
                                    Watch Now <ExternalLink size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default LearningResources;
