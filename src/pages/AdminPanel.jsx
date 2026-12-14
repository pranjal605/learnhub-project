import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Filter, Settings, Shield, Database, HelpCircle, BookOpen, BarChart3, Users, CheckCircle2 } from 'lucide-react';

function AdminPanel() {
    const [activeTab, setActiveTab] = useState('subjects');
    const [searchQuery, setSearchQuery] = useState('');

    const overviewStats = [
        { label: 'Total Subjects', value: '6', icon: <Database size={18} />, color: 'var(--primary)' },
        { label: 'Active Topics', value: '42', icon: <BookOpen size={18} />, color: 'var(--secondary)' },
        { label: 'Total Questions', value: '380', icon: <HelpCircle size={18} />, color: 'var(--accent)' },
        { label: 'Active Users', value: '1.2k', icon: <Users size={18} />, color: 'var(--text-muted)' },
    ];

    const subjects = [
        { name: 'DSA', topics: 12, questions: 120, status: 'Published', updated: '2h ago' },
        { name: 'DBMS', topics: 8, questions: 80, status: 'Published', updated: '1d ago' },
        { name: 'OS', topics: 6, questions: 60, status: 'Draft', updated: '3d ago' },
        { name: 'CN', topics: 5, questions: 50, status: 'Draft', updated: '1w ago' },
    ];

    const tabs = ['Subjects', 'Topics', 'Questions', 'Resources'];

    const filtered = subjects.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="section">
            <div className="container">
                {/* Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12 animate-fade-in">
                    <div>
                        <div className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                            <Shield size={12} /> System Administrator
                        </div>
                        <h1 className="mb-2">Control Center</h1>
                        <p className="text-text-muted">Manage curriculum content, topics, and assessment questions.</p>
                    </div>
                    <button className="btn btn-primary px-8 py-3 flex items-center gap-2 shadow-glow">
                        <Plus size={20} /> Deploy New {activeTab === 'subjects' ? 'Subject' : 'Module'}
                    </button>
                </div>

                {/* Overview Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {overviewStats.map((stat, i) => (
                        <div key={i} className="card group animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-2xl bg-glass border border-glass-border" style={{ color: stat.color }}>
                                    {stat.icon}
                                </div>
                            </div>
                            <div className="text-3xl font-bold mb-1 break-words">{stat.value}</div>
                            <div className="text-xs text-text-muted font-medium uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Data Table */}
                <div className="glass-panel p-0 overflow-hidden animate-fade-in delay-300">
                    {/* Tabs */}
                    <div className="flex border-b border-glass-border overflow-x-auto px-4">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`px-6 py-4 font-semibold text-sm whitespace-normal border-b-2 transition-all ${activeTab === tab.toLowerCase()
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-text-muted hover:text-white'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Search & Filter Bar */}
                    <div className="p-6 border-b border-glass-border flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full bg-bg-darker border border-glass-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                                placeholder={`Search ${activeTab}...`}
                            />
                        </div>
                        <div className="flex gap-3">
                            <button className="btn btn-outline p-3">
                                <Filter size={18} />
                            </button>
                            <button className="btn btn-outline p-3">
                                <BarChart3 size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-glass-border">
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-text-muted">Module Name</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-text-muted">Topics</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-text-muted">Questions</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-text-muted">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-text-muted">Last Updated</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-text-muted">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((subject, idx) => (
                                    <tr key={idx} className="border-b border-glass-border hover:bg-glass/50 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xs font-bold border border-primary/20">
                                                    {subject.name.slice(0, 2)}
                                                </div>
                                                <span className="font-bold">{subject.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-text-muted">{subject.topics}</td>
                                        <td className="px-6 py-5 text-text-muted">{subject.questions}</td>
                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${subject.status === 'Published'
                                                ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                                                : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                                                }`}>
                                                {subject.status === 'Published' && <CheckCircle2 size={10} />}
                                                {subject.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-text-muted text-sm">{subject.updated}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="px-6 py-4 flex items-center justify-between text-xs text-text-muted border-t border-glass-border">
                        <span>Showing {filtered.length} of {subjects.length} entries</span>
                        <span className="font-bold text-primary uppercase tracking-widest">SYSTEM ONLINE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;
