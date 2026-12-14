import { Link } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Trophy,
    Flame,
    Clock,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    LogOut,
    Zap,
    Target,
    Activity,
    ChevronRight,
    Star,
    Shield
} from 'lucide-react';

function Dashboard() {
    const stats = [
        { label: 'Neural Syncs', value: '12', icon: <CheckCircle2 size={18} />, color: 'var(--primary)', trend: '+3' },
        { label: 'Avg. Precision', value: '84%', icon: <Target size={18} />, color: 'var(--accent)', trend: '+2%' },
        { label: 'Active Streak', value: '5 Days', icon: <Flame size={18} />, color: 'var(--secondary)', trend: 'Best: 12' },
        { label: 'Uptime', value: '18.5h', icon: <Clock size={18} />, color: 'var(--text-muted)', trend: '+1.2h' },
    ];

    const recentActivity = [
        { topic: 'Arrays & Hashing', subject: 'DSA', score: '9/10', status: 'Optimal', time: '2h ago' },
        { topic: 'Relational Schema', subject: 'DBMS', score: '7/10', status: 'Stable', time: '5h ago' },
        { topic: 'Process Sync', subject: 'OS', score: '8/10', status: 'Optimal', time: 'Yesterday' },
    ];

    const weakSectors = [
        { topic: 'Dynamic Programming', level: 40, icon: <AlertCircle size={14} /> },
        { topic: 'Network Protocols', level: 55, icon: <Activity size={14} /> },
    ];

    return (
        <div className="flex min-h-screen bg-bg-dark">
            {/* Nav Sidebar */}
            <aside className="w-20 lg:w-72 border-r border-glass-border bg-glass backdrop-blur-xl hidden md:flex flex-col">
                <div className="p-8 border-b border-glass-border">
                    <div className="flex items-center gap-3">
                        <div className="logo-icon w-10 h-10">
                            <Zap className="text-white" size={20} />
                        </div>
                        <span className="font-bold text-xl hidden lg:block uppercase tracking-wider">Neural Hub</span>
                    </div>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    <Link to="/dashboard" className="flex items-center justify-between p-4 rounded-2xl bg-primary/10 text-primary border border-primary/20 group">
                        <div className="flex items-center gap-3">
                            <LayoutDashboard size={20} />
                            <span className="font-bold hidden lg:block">Command Center</span>
                        </div>
                        <ChevronRight size={14} className="hidden lg:block" />
                    </Link>
                    <Link to="/subjects" className="flex items-center gap-3 p-4 rounded-2xl text-text-muted hover:text-white hover:bg-glass border border-transparent transition-all">
                        <BookOpen size={20} />
                        <span className="font-medium hidden lg:block">Neural Streams</span>
                    </Link>
                </nav>

                <div className="p-6 border-t border-glass-border">
                    <div className="glass-panel p-4 mb-4 hidden lg:block">
                        <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase mb-2">
                            <Star size={12} /> Pro Status
                        </div>
                        <p className="text-[10px] text-text-muted leading-relaxed">Your neural sync rate is in the top 5% of global learners.</p>
                    </div>
                    <Link to="/auth" className="flex items-center gap-3 p-4 rounded-2xl text-text-muted hover:text-red-400 transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium hidden lg:block">Terminate Session</span>
                    </Link>
                </div>
            </aside>

            {/* Main Dashboard */}
            <main className="flex-1 overflow-y-auto p-6 lg:p-12">
                <div className="max-w-6xl mx-auto">
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 animate-fade-in">
                        <div>
                            <div className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                                <Activity size={12} /> System Status: Operational
                            </div>
                            <h1 className="mb-2">Welcome Back, Soniy</h1>
                            <p className="text-text-muted">Your personal learning architecture is currently optimized for DSA topics.</p>
                        </div>
                        <div className="glass-panel px-6 py-4 border-primary/20 flex items-center gap-4 bg-primary/5">
                            <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary font-bold">
                                4
                            </div>
                            <div>
                                <div className="text-xs font-bold uppercase tracking-widest text-text-muted">Current Level</div>
                                <div className="text-lg font-bold">Protagonist Elite</div>
                            </div>
                        </div>
                    </header>

                    {/* Dashboard Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {stats.map((stat, i) => (
                            <div key={i} className="card group animate-fade-in flex flex-col" style={{ animationDelay: `${i * 100}ms` }}>
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 rounded-2xl bg-glass border border-glass-border text-text-muted group-hover:text-white transition-colors" style={{ color: stat.color }}>
                                        {stat.icon}
                                    </div>
                                    <span className="text-[10px] font-bold py-1 px-2 rounded-full bg-glass border border-glass-border text-text-muted">
                                        {stat.trend}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <div className="text-3xl font-bold mb-1 tracking-tight break-words">{stat.value}</div>
                                    <div className="text-xs font-medium text-text-muted uppercase tracking-wider">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Feed Side */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="glass-panel p-8 animate-fade-in delay-400">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="mb-0 flex items-center gap-3">
                                        <Activity className="text-primary" size={24} />
                                        Activity Feed
                                    </h3>
                                    <Link to="/subjects" className="text-xs font-bold text-primary uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-all">
                                        Expand Log
                                    </Link>
                                </div>

                                <div className="space-y-4">
                                    {recentActivity.map((activity, i) => (
                                        <div key={i} className="flex items-center justify-between p-5 rounded-[1.5rem] bg-glass border border-glass-border hover:border-primary/30 transition-all group">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-xl bg-bg-dark flex items-center justify-center text-primary group-hover:shadow-glow transition-all">
                                                    <BookOpen size={20} />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-lg mb-0.5">{activity.topic}</div>
                                                    <div className="text-xs text-text-muted flex items-center gap-2">
                                                        <span className="text-primary/70">{activity.subject}</span>
                                                        <span>•</span>
                                                        <span>{activity.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-lg font-bold text-primary mb-0.5">{activity.score}</div>
                                                <div className="text-[10px] font-bold uppercase tracking-widest text-green-500/80">{activity.status}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Analysis Side */}
                        <div className="space-y-8 animate-fade-in delay-500">
                            <div className="glass-panel p-8 border-secondary/20">
                                <h4 className="mb-6 flex items-center gap-3 text-secondary">
                                    <Shield size={20} /> Vulnerability Analysis
                                </h4>
                                <div className="space-y-6">
                                    {weakSectors.map((sector, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-center mb-3">
                                                <span className="text-xs font-bold uppercase tracking-wider">{sector.topic}</span>
                                                <span className="text-xs font-bold text-red-500">{sector.level}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-bg-dark rounded-full overflow-hidden border border-glass-border">
                                                <div className="h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" style={{ width: `${sector.level}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[10px] text-text-muted mt-8 leading-relaxed italic">
                                    Architecture risk identified in specific neural sectors. Re-sync recommended.
                                </p>
                            </div>

                            <div className="card bg-primary/10 border-primary/20 p-8 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                    <Trophy size={80} />
                                </div>
                                <div className="relative z-10">
                                    <h4 className="mb-2">Neural Synergy</h4>
                                    <p className="text-xs text-text-muted mb-6">Complete the upcoming Mock Assessment to unlock the 'Elite Architect' badge.</p>
                                    <div className="p-4 bg-glass rounded-2xl flex items-center gap-4 border border-glass-border">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                            <Star size={20} fill="currentColor" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold">1,240 XP</div>
                                            <div className="text-[10px] text-text-muted uppercase font-bold">Total Accumulated</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
