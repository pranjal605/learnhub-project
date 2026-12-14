import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpen,
    Target,
    BarChart3,
    Sparkles,
    Code2,
    Cpu,
    Database,
    Globe,
    Zap,
    Users,
    Shield
} from 'lucide-react';

function LandingPage() {
    const features = [
        {
            icon: <BookOpen className="text-primary" size={32} />,
            title: "Structured Roadmaps",
            description: "No more guessing. Follow industry-vetted paths from beginner to senior engineer."
        },
        {
            icon: <Code2 className="text-secondary" size={32} />,
            title: "Real-world Practice",
            description: "Solve problems in our integrated IDE. Practice like you're in a real production environment."
        },
        {
            icon: <Target className="text-accent" size={32} />,
            title: "Interview Ready",
            description: "Curated resources focused on top-tier engineering interviews and core fundamentals."
        }
    ];

    const stats = [
        { label: "Active Students", value: "10K+" },
        { label: "Learning Hours", value: "500K+" },
        { label: "Success Rate", value: "95%" }
    ];

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="section relative overflow-hidden" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -z-10"></div>

                <div className="container text-center">
                    <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full border border-glass-border bg-glass mb-8">
                        <Sparkles size={16} className="text-accent" />
                        <span className="text-sm font-medium">Empowering the next generation of engineers</span>
                    </div>

                    <h1 className="animate-fade-in mb-6">
                        Master Computer Science <br />
                        <span className="text-primary">With Precision.</span>
                    </h1>

                    <p className="animate-fade-in delay-100 text-xl text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
                        The ultimate learning aggregator for CS students. Structured roadmaps,
                        curated resources, and elite practice environments in one place.
                    </p>

                    <div className="animate-fade-in delay-200 flex flex-wrap justify-center gap-4">
                        <Link to="/subjects" className="btn btn-primary px-10 py-4">
                            Start Learning Now
                            <ArrowRight size={20} />
                        </Link>
                        <Link to="/career-navigator" className="btn btn-outline px-10 py-4">
                            Build My Roadmap
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-12 border-y border-glass-border bg-glass">
                <div className="container">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                        {stats.map((stat, i) => (
                            <div key={i} className="animate-fade-in" style={{ animationDelay: `${(i + 4) * 100}ms` }}>
                                <h2 className="text-primary mb-1">{stat.value}</h2>
                                <p className="text-xs sm:text-sm uppercase tracking-widest font-semibold">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="mb-4">Why Choose LearnHub?</h2>
                        <p className="text-text-muted max-w-xl mx-auto">
                            We've aggregated the best of the web into a single, cohesive
                            learning experience designed for maximum retention.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, i) => (
                            <div key={i} className="card group animate-fade-in flex flex-col" style={{ animationDelay: `${(i + 1) * 200}ms` }}>
                                <div className="flex-1">
                                    <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                                        {feature.icon}
                                    </div>
                                    <h3 className="mb-4">{feature.title}</h3>
                                    <p className="text-text-muted leading-relaxed mb-6">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Subject Categories */}
            <section className="section bg-bg-darker">
                <div className="container">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="mb-4">Explore Core Subjects</h2>
                            <p className="text-text-muted">Dive deep into the fundamentals of Computer Science.</p>
                        </div>
                        <Link to="/subjects" className="btn btn-outline">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-6">
                        {[
                            { name: "DSA", icon: <Code2 />, color: "var(--primary)" },
                            { name: "DBMS", icon: <Database />, color: "var(--secondary)" },
                            { name: "OS", icon: <Cpu />, color: "#f59e0b" },
                            { name: "Networks", icon: <Globe />, color: "#ef4444" }
                        ].map((sub, i) => (
                            <Link key={i} to="/subjects" className="card flex flex-col items-center justify-center p-6 text-center hover:border-primary">
                                <div style={{ color: sub.color, marginBottom: '1rem' }}>
                                    {sub.icon}
                                </div>
                                <h4 className="font-bold">{sub.name}</h4>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section">
                <div className="container">
                    <div className="glass-panel p-12 rounded-[2rem] text-center border border-primary/20 shadow-glow">
                        <h2 className="mb-6">Ready to Accelerate Your Career?</h2>
                        <p className="text-text-muted mb-10 max-w-xl mx-auto">
                            Join thousands of students who are mastering CS fundamentals
                            and landing dream jobs at top tech companies.
                        </p>
                        <Link to="/auth" className="btn btn-primary px-12 py-4 text-lg">
                            Get Started for Free
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default LandingPage;
