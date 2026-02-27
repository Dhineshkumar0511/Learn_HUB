import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Quiz.css';

const Quiz = () => {
    const { topic } = useParams();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [quizComplete, setQuizComplete] = useState(false);
    const [selectedQuiz, setSelectedQuiz] = useState(null);

    const quizzes = [
        {
            id: 'arrays',
            title: 'Arrays Fundamentals',
            icon: '📦',
            description: 'Test your knowledge of array data structures',
            questions: [
                {
                    question: 'What is the time complexity of accessing an element in an array by index?',
                    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
                    correct: 0,
                    explanation: 'Arrays provide constant time O(1) access because elements are stored in contiguous memory locations.'
                },
                {
                    question: 'What happens when you insert an element at the beginning of an array?',
                    options: [
                        'All elements remain in place',
                        'Only the first element moves',
                        'All existing elements shift right by one position',
                        'The array becomes unsorted'
                    ],
                    correct: 2,
                    explanation: 'Inserting at the beginning requires shifting all existing elements to make room for the new element.'
                },
                {
                    question: 'What is the space complexity of an array with n elements?',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 2,
                    explanation: 'An array requires O(n) space as it stores n elements in contiguous memory.'
                },
                {
                    question: 'Which operation is most efficient in an array?',
                    options: ['Insert at beginning', 'Delete from beginning', 'Access by index', 'Insert in the middle'],
                    correct: 2,
                    explanation: 'Access by index is O(1) while other operations require shifting elements.'
                },
                {
                    question: 'What is the main disadvantage of arrays?',
                    options: [
                        'Slow access time',
                        'Fixed size (in static arrays)',
                        'Cannot store integers',
                        'No way to search elements'
                    ],
                    correct: 1,
                    explanation: 'Static arrays have a fixed size that must be declared at creation, making them inflexible.'
                }
            ]
        },
        {
            id: 'sorting',
            title: 'Sorting Algorithms',
            icon: '📈',
            description: 'Challenge yourself on sorting algorithm concepts',
            questions: [
                {
                    question: 'What is the average time complexity of Bubble Sort?',
                    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
                    correct: 2,
                    explanation: 'Bubble Sort has O(n²) average complexity due to its nested loops comparing adjacent elements.'
                },
                {
                    question: 'Which sorting algorithm is generally the fastest for large datasets?',
                    options: ['Bubble Sort', 'Selection Sort', 'Quick Sort', 'Insertion Sort'],
                    correct: 2,
                    explanation: 'Quick Sort has an average time complexity of O(n log n) and is very efficient in practice.'
                },
                {
                    question: 'What is the best-case time complexity of Bubble Sort?',
                    options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'],
                    correct: 1,
                    explanation: 'When the array is already sorted, Bubble Sort only needs one pass through, giving O(n).'
                },
                {
                    question: 'Which sorting algorithm is stable?',
                    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
                    correct: 2,
                    explanation: 'Merge Sort is stable because it preserves the relative order of equal elements.'
                },
                {
                    question: 'What is the space complexity of Merge Sort?',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correct: 2,
                    explanation: 'Merge Sort requires O(n) additional space for the temporary arrays during merging.'
                }
            ]
        },
        {
            id: 'stacks',
            title: 'Stacks & Queues',
            icon: '📚',
            description: 'Master stack and queue data structures',
            questions: [
                {
                    question: 'What principle does a Stack follow?',
                    options: ['FIFO', 'LIFO', 'Random Access', 'Priority Based'],
                    correct: 1,
                    explanation: 'Stack follows Last In First Out (LIFO) - the last element added is the first to be removed.'
                },
                {
                    question: 'What is the time complexity of push and pop operations in a stack?',
                    options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
                    correct: 1,
                    explanation: 'Both push and pop operate on the top of the stack, making them O(1) operations.'
                },
                {
                    question: 'Which data structure is used to implement function call recursion?',
                    options: ['Queue', 'Array', 'Stack', 'Graph'],
                    correct: 2,
                    explanation: 'The call stack uses a stack data structure to manage function calls and returns.'
                },
                {
                    question: 'What happens when you try to pop from an empty stack?',
                    options: ['Returns null', 'Stack Overflow', 'Stack Underflow', 'No effect'],
                    correct: 2,
                    explanation: 'Popping from an empty stack causes a Stack Underflow error.'
                },
                {
                    question: 'Which application does NOT typically use a stack?',
                    options: ['Undo functionality', 'Browser back button', 'Print queue', 'Expression evaluation'],
                    correct: 2,
                    explanation: 'Print queues use Queue (FIFO), not Stack, to process documents in order.'
                }
            ]
        }
    ];

    useEffect(() => {
        if (topic) {
            const quiz = quizzes.find(q => q.id === topic);
            if (quiz) {
                setSelectedQuiz(quiz);
                resetQuiz();
            }
        }
    }, [topic]);

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
        setAnswered(false);
        setQuizComplete(false);
    };

    const handleSelectQuiz = (quiz) => {
        setSelectedQuiz(quiz);
        resetQuiz();
    };

    const handleAnswerSelect = (index) => {
        if (answered) return;

        setSelectedAnswer(index);
        setAnswered(true);
        setShowResult(true);

        if (index === selectedQuiz.questions[currentQuestion].correct) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestion < selectedQuiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setShowResult(false);
            setAnswered(false);
        } else {
            setQuizComplete(true);
        }
    };

    const getScoreMessage = () => {
        const percentage = (score / selectedQuiz.questions.length) * 100;
        if (percentage >= 80) return { text: 'Excellent! 🎉', color: '#10b981' };
        if (percentage >= 60) return { text: 'Good job! 👍', color: '#f59e0b' };
        return { text: 'Keep practicing! 💪', color: '#ef4444' };
    };

    if (!selectedQuiz) {
        return (
            <div className="quiz-page">
                <div className="container">
                    <header className="quiz-header">
                        <h1>📝 Knowledge Quizzes</h1>
                        <p>Test your understanding of programming and DSA concepts</p>
                    </header>

                    <div className="quiz-selection">
                        {quizzes.map((quiz) => (
                            <button
                                key={quiz.id}
                                className="quiz-card card card-glow"
                                onClick={() => handleSelectQuiz(quiz)}
                            >
                                <span className="quiz-icon">{quiz.icon}</span>
                                <h3>{quiz.title}</h3>
                                <p>{quiz.description}</p>
                                <div className="quiz-meta">
                                    <span>{quiz.questions.length} Questions</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (quizComplete) {
        const scoreInfo = getScoreMessage();
        return (
            <div className="quiz-page">
                <div className="container">
                    <div className="quiz-complete-card">
                        <div className="complete-icon">{selectedQuiz.icon}</div>
                        <h2>Quiz Complete!</h2>
                        <div className="score-display" style={{ color: scoreInfo.color }}>
                            <span className="score-number">{score}/{selectedQuiz.questions.length}</span>
                            <span className="score-message">{scoreInfo.text}</span>
                        </div>
                        <div className="score-bar">
                            <div
                                className="score-fill"
                                style={{
                                    width: `${(score / selectedQuiz.questions.length) * 100}%`,
                                    background: scoreInfo.color
                                }}
                            ></div>
                        </div>
                        <div className="complete-actions">
                            <button className="btn btn-primary" onClick={resetQuiz}>
                                Try Again
                            </button>
                            <button className="btn btn-secondary" onClick={() => setSelectedQuiz(null)}>
                                Choose Another Quiz
                            </button>
                            <Link to={`/visualizer/${selectedQuiz.id}`} className="btn btn-secondary">
                                Practice Visualization
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const question = selectedQuiz.questions[currentQuestion];

    return (
        <div className="quiz-page">
            <div className="container">
                <div className="quiz-container">
                    {/* Progress */}
                    <div className="quiz-progress">
                        <div className="progress-info">
                            <span>{selectedQuiz.icon} {selectedQuiz.title}</span>
                            <span>Question {currentQuestion + 1} of {selectedQuiz.questions.length}</span>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${((currentQuestion + 1) / selectedQuiz.questions.length) * 100}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* Question */}
                    <div className="question-card">
                        <h2 className="question-text">{question.question}</h2>

                        <div className="options-grid">
                            {question.options.map((option, index) => (
                                <button
                                    key={index}
                                    className={`option-btn ${selectedAnswer === index ? 'selected' : ''} 
                    ${showResult && index === question.correct ? 'correct' : ''}
                    ${showResult && selectedAnswer === index && index !== question.correct ? 'incorrect' : ''}`}
                                    onClick={() => handleAnswerSelect(index)}
                                    disabled={answered}
                                >
                                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                                    <span className="option-text">{option}</span>
                                    {showResult && index === question.correct && (
                                        <span className="option-icon">✓</span>
                                    )}
                                    {showResult && selectedAnswer === index && index !== question.correct && (
                                        <span className="option-icon">✗</span>
                                    )}
                                </button>
                            ))}
                        </div>

                        {showResult && (
                            <div className={`explanation ${selectedAnswer === question.correct ? 'correct' : 'incorrect'}`}>
                                <strong>{selectedAnswer === question.correct ? '✓ Correct!' : '✗ Incorrect'}</strong>
                                <p>{question.explanation}</p>
                            </div>
                        )}

                        {answered && (
                            <button className="btn btn-primary btn-lg next-btn" onClick={handleNextQuestion}>
                                {currentQuestion < selectedQuiz.questions.length - 1 ? 'Next Question' : 'See Results'}
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Score */}
                    <div className="current-score">
                        <span>Current Score: {score}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Quiz;
