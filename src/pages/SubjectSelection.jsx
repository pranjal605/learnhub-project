import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { learningData } from '../data/learningData';

function SubjectSelection() {
    const subjects = learningData.subjects;

    const renderIcon = (iconName, color) => {
        const Icon = LucideIcons[iconName] || LucideIcons.BookOpen;
        return (
            <div className="logo-icon" style={{
                background: `linear-gradient(135deg, ${color}, #000000)`,
                width: '64px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                boxShadow: `0 8px 16px -4px ${color}66`
            }}>
                <Icon size={32} color="white" />
            </div>
        );
    };

    const subjectDescriptions = {
        'dsa': 'Master algorithms and data structures through structured roadmaps.',
        'dbms': 'Learn relational databases, SQL queries, and normalization.',
        'os': 'Explore process management, memory allocation, and OS concepts.',
        'cn': 'Understand networking layers, TCP/IP, and internet protocols.',
        'webdev': 'Build modern, responsive web applications using the latest tech.',
        'software-eng': 'SDLC models, agile methodologies, and professional design patterns.'
    };

    return (
        <div className="section">
            <div className="container">
                <div className="text-center mb-16 animate-fade-in">
                    <h1 className="mb-4">Master Your Core Subjects</h1>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Choose a subject to explore our curated roadmaps, learning resources,
                        quizzes, and coding practice environments.
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {subjects.map((subject, i) => (
                        <Link
                            key={subject.id}
                            to={`/subjects/${subject.id}`}
                            className="card flex flex-col items-center text-center animate-fade-in group"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            <div className="flex-1 flex flex-col items-center">
                                {renderIcon(subject.icon, subject.color)}
                                <h3 className="mb-3 group-hover:text-primary transition-colors">{subject.name}</h3>
                                <p className="text-text-muted mb-6 text-sm leading-relaxed">
                                    {subjectDescriptions[subject.id] || 'Explore curated topics and resources.'}
                                </p>
                            </div>
                            <div className="btn btn-outline w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary mt-auto">
                                Launch Course
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default SubjectSelection;
