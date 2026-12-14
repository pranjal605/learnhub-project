import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HelpCircle, Clock, ChevronRight, ChevronLeft, Info, CheckCircle2, XCircle } from 'lucide-react';
import { quizData } from '../data/learningData';

function QuizPage() {
    const { topicId } = useParams();
    const navigate = useNavigate();

    const questions = quizData[topicId] || [
        { id: 1, question: `Which of the following is most relevant to ${topicId}?`, options: ['Option A', 'Option B', 'Option C', 'Option D'], correct: 0, explanation: 'This is a foundational concept in this topic.' },
        { id: 2, question: `What is the primary goal of studying ${topicId}?`, options: ['Efficiency', 'Scalability', 'Security', 'All of the above'], correct: 3, explanation: 'Modern software requires all these attributes.' }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(questions.length * 60);

    useEffect(() => {
        if (timeLeft <= 0 || isSubmitted) return;
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, isSubmitted]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleOptionSelect = (optionIndex) => {
        if (isSubmitted) return;
        setAnswers({ ...answers, [currentQuestion]: optionIndex });
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            handleFinish();
        }
    };

    const handleFinish = () => {
        const score = questions.reduce((acc, q, idx) => acc + (answers[idx] === q.correct ? 1 : 0), 0);
        navigate(`/result/${topicId}?score=${score}&total=${questions.length}`);
    };

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
        <div className="section min-h-screen flex items-center justify-center">
            <div className="container max-w-4xl">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 animate-fade-in">
                    <div className="flex items-center gap-4">
                        <div className="logo-icon w-12 h-12">
                            <HelpCircle className="text-white" size={24} />
                        </div>
                        <div>
                            <h2 className="mb-0 text-2xl">{topicId.charAt(0).toUpperCase() + topicId.slice(1)} Proficiency</h2>
                            <p className="text-text-muted text-sm">Assessment Protocol Active</p>
                        </div>
                    </div>

                    <div className="glass-panel px-6 py-2 border-primary/20 flex items-center gap-3">
                        <Clock size={20} className={timeLeft < 30 ? 'text-red-500 animate-pulse' : 'text-primary'} />
                        <span className={`font-mono text-xl font-bold ${timeLeft < 30 ? 'text-red-500' : 'text-primary'}`}>
                            {formatTime(timeLeft)}
                        </span>
                    </div>
                </div>

                <div className="w-full h-1 bg-glass rounded-full mb-12 relative overflow-hidden">
                    <div
                        className="absolute h-full bg-primary shadow-glow transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                <div className="card p-8 md:p-12 relative animate-fade-in">
                    <div className="absolute top-8 right-8 text-sm font-bold text-text-muted">
                        QUESTION {currentQuestion + 1} / {questions.length}
                    </div>

                    <div className="mb-10">
                        <h3 className="text-2xl font-bold leading-relaxed mb-8 pr-12">
                            {questions[currentQuestion].question}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {questions[currentQuestion].options.map((option, index) => {
                                const isSelected = answers[currentQuestion] === index;
                                const isCorrect = questions[currentQuestion].correct === index;

                                let stateStyles = "border-glass-border hover:border-primary/50 bg-glass";
                                if (isSelected) stateStyles = "border-primary bg-primary/10 shadow-glow";
                                if (isSubmitted) {
                                    if (isCorrect) stateStyles = "border-green-500 bg-green-500/10";
                                    else if (isSelected) stateStyles = "border-red-500 bg-red-500/10";
                                }

                                return (
                                    <button
                                        key={index}
                                        onClick={() => handleOptionSelect(index)}
                                        disabled={isSubmitted}
                                        className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 flex items-center gap-4 ${stateStyles}`}
                                    >
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0`}>
                                            {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-glow"></div>}
                                            {isSubmitted && isCorrect && <CheckCircle2 size={16} className="text-green-500" />}
                                            {isSubmitted && !isCorrect && isSelected && <XCircle size={16} className="text-red-500" />}
                                        </div>
                                        <span className="font-medium text-lg">{option}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {isSubmitted && (
                        <div className="glass-panel p-6 border-secondary/20 mb-10 animate-fade-in">
                            <div className="flex gap-4 items-start">
                                <Info className="text-secondary shrink-0 mt-1" size={20} />
                                <div>
                                    <p className="font-bold text-secondary mb-2 uppercase tracking-widest text-xs">Explanation</p>
                                    <p className="text-text-muted leading-relaxed">{questions[currentQuestion].explanation}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between items-center pt-8 border-t border-glass-border">
                        <button
                            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                            disabled={currentQuestion === 0}
                            className="btn btn-outline px-6 py-3 disabled:opacity-20"
                        >
                            <ChevronLeft size={20} /> Back
                        </button>

                        <div className="flex gap-4">
                            {currentQuestion === questions.length - 1 ? (
                                <button
                                    onClick={handleFinish}
                                    className="btn btn-primary px-10 py-3 text-lg"
                                >
                                    Complete Assessment
                                </button>
                            ) : (
                                <button
                                    onClick={handleNext}
                                    disabled={answers[currentQuestion] === undefined}
                                    className="btn btn-primary px-10 py-3 text-lg"
                                >
                                    Continue <ChevronRight size={20} />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuizPage;
