import React, { useState } from 'react';
import { Upload, Sparkles, Map, Target, RotateCcw, CheckCircle2, ArrowRight, Cpu, AlertCircle } from 'lucide-react';
import { getApiUrl } from '../utils/api';

const AICareerNavigator = () => {
    const [selectedRole, setSelectedRole] = useState('');
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [analysisResult, setAnalysisResult] = useState(null);

    const roles = [
        { id: 'sde', name: 'SDE', full: 'Software Development Engineer', icon: '💻' },
        { id: 'ds', name: 'Data Scientist', full: 'Data Science & Analytics', icon: '📊' },
        { id: 'aiml', name: 'AI/ML Engineer', full: 'Artificial Intelligence', icon: '🤖' },
        { id: 'devops', name: 'DevOps', full: 'Cloud & Infrastructure', icon: '⚙️' },
    ];

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            setErrorMessage('Please upload a PDF resume (.pdf).');
            return;
        }
        setErrorMessage('');
        setResumeFile(file);
    };

    const handleGenerate = async () => {
        if (!selectedRole) {
            setErrorMessage('Please select a target role.');
            return;
        }
        if (!resumeFile) {
            setErrorMessage('Please upload your PDF resume.');
            return;
        }

        const roleObj = roles.find((r) => r.id === selectedRole);
        setLoading(true);
        setErrorMessage('');

        try {
            const formData = new FormData();
            formData.append('resume', resumeFile);
            formData.append('role', roleObj.full);

            const response = await fetch(`${getApiUrl()}/api/career/roadmap`, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.details || data.error || 'Failed to generate roadmap.');
            }

            setAnalysisResult({
                role: roleObj,
                roadmap: data.roadmap || [],
                missingSkills: data.missingSkills || [],
                model: data.model
            });
        } catch (error) {
            console.error('Error generating roadmap:', error);
            setErrorMessage(error.message || 'Failed to generate roadmap.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section">
            <div className="container max-w-5xl">
                {/* Header */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-glass-border bg-glass mb-6 text-xs font-bold uppercase tracking-widest text-secondary">
                        <Sparkles size={12} /> Neural Career Matrix
                    </div>
                    <h1 className="mb-4">AI Career Navigator</h1>
                    <p className="text-text-muted max-w-xl mx-auto">
                        Upload your resume and select a target role. Our neural engine will synthesize a personalized skill roadmap.
                    </p>
                </div>

                {!analysisResult ? (
                    <div className="space-y-8 animate-fade-in">
                        {/* Step 1: Upload Resume */}
                        <div className="glass-panel p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                                    1
                                </div>
                                <h3 className="mb-0">Upload Resume</h3>
                            </div>
                            <label
                                htmlFor="resume-upload"
                                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-glass-border rounded-3xl cursor-pointer hover:border-primary/50 transition-colors group bg-bg-darker"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:shadow-glow transition-all">
                                    <Upload size={24} />
                                </div>
                                <p className="font-bold mb-1 group-hover:text-primary transition-colors">
                                    {resumeFile ? resumeFile.name : 'Drop resume here or click to upload'}
                                </p>
                                <p className="text-xs text-text-muted">PDF only — Max 10MB</p>
                                <input
                                    id="resume-upload"
                                    type="file"
                                    accept=".pdf"
                                    className="hidden"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </div>

                        {/* Step 2: Select Role */}
                        <div className="glass-panel p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                                    2
                                </div>
                                <h3 className="mb-0">Select Target Role</h3>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {roles.map((role) => (
                                    <button
                                        key={role.id}
                                        onClick={() => setSelectedRole(role.id)}
                                        className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${selectedRole === role.id
                                            ? 'border-primary bg-primary/10 shadow-glow'
                                            : 'border-glass-border bg-glass hover:border-primary/40'
                                            }`}
                                    >
                                        <span className="text-3xl">{role.icon}</span>
                                        <span className="text-sm font-bold text-center">{role.name}</span>
                                        <span className="text-xs text-text-muted text-center leading-snug">{role.full}</span>
                                        {selectedRole === role.id && (
                                            <CheckCircle2 size={16} className="text-primary" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {errorMessage && (
                            <div className="glass-panel p-4 border-red-500/40 bg-red-500/10 text-red-300 flex items-center gap-3 text-sm">
                                <AlertCircle size={18} className="shrink-0" />
                                <span>{errorMessage}</span>
                            </div>
                        )}

                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="btn btn-primary w-full py-5 text-lg flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <>
                                    <Cpu size={20} className="animate-pulse" />
                                    Neural Analysis in Progress...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Generate Neural Roadmap
                                </>
                            )}
                        </button>
                    </div>
                ) : (
                    <div className="animate-fade-in space-y-8">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                            <div>
                                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <CheckCircle2 size={12} /> Analysis Complete
                                </div>
                                <h2 className="mb-1">Path to {analysisResult.role.name}</h2>
                                <p className="text-text-muted">
                                    {analysisResult.role.full} Roadmap
                                    {analysisResult.model ? ` • Powered by Groq (${analysisResult.model})` : ''}
                                </p>
                            </div>
                            <button
                                onClick={() => setAnalysisResult(null)}
                                className="btn btn-outline px-6 py-3 flex items-center gap-2"
                            >
                                <RotateCcw size={16} /> Re-analyze
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Roadmap */}
                            <div className="lg:col-span-2 glass-panel p-8">
                                <h3 className="mb-8 flex items-center gap-3">
                                    <Map className="text-primary" size={22} /> Neural Roadmap
                                </h3>
                                <div className="relative">
                                    <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-transparent opacity-30"></div>
                                    <div className="space-y-6">
                                        {analysisResult.roadmap.map((step, i) => (
                                            <div key={i} className="flex items-start gap-6 pl-2 group">
                                                <div className="w-10 h-10 rounded-full border-2 border-primary/30 bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0 group-hover:border-primary group-hover:shadow-glow transition-all z-10">
                                                    {i + 1}
                                                </div>
                                                <div className="flex-1 p-4 rounded-2xl bg-glass border border-glass-border group-hover:border-primary/30 transition-all">
                                                    <p className="font-medium">{step}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Skill Gap */}
                            <div className="glass-panel p-8 border-secondary/20 h-fit">
                                <h3 className="mb-6 flex items-center gap-3 text-secondary">
                                    <Target size={22} /> Skill Gaps
                                </h3>
                                <p className="text-xs text-text-muted mb-6 leading-relaxed">
                                    Based on your resume analysis, these are the critical skills you need to acquire:
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {analysisResult.missingSkills.map((skill, i) => (
                                        <span key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium">
                                            <ArrowRight size={12} /> {skill}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-8 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Neural Tip</p>
                                    <p className="text-xs text-text-muted leading-relaxed">
                                        Focus on the top 2 skill gaps first. Master them before moving to the next.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AICareerNavigator;
