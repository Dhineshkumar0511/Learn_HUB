import { Link } from 'react-router-dom';
import './Learn.css';

const Learn = () => {
    const categories = [
        {
            title: 'Data Structures',
            description: 'Learn fundamental data structures with visual representations',
            icon: '📊',
            topics: [
                { name: 'Arrays', path: '/visualizer/arrays', difficulty: 'Beginner', duration: '15 min' },
                { name: 'Linked Lists', path: '/visualizer/linked-lists', difficulty: 'Beginner', duration: '20 min' },
                { name: 'Stacks', path: '/visualizer/stacks', difficulty: 'Beginner', duration: '15 min' },
                { name: 'Queues', path: '/visualizer/queues', difficulty: 'Beginner', duration: '15 min' },
                { name: 'Hash Tables', path: '/visualizer/hash-tables', difficulty: 'Intermediate', duration: '25 min' },
                { name: 'Trees', path: '/visualizer/trees', difficulty: 'Intermediate', duration: '30 min' },
                { name: 'Graphs', path: '/visualizer/graphs', difficulty: 'Advanced', duration: '40 min' },
                { name: 'Heaps', path: '/visualizer/heaps', difficulty: 'Advanced', duration: '30 min' },
            ]
        },
        {
            title: 'Algorithms',
            description: 'Master algorithmic concepts through step-by-step animations',
            icon: '⚡',
            topics: [
                { name: 'Bubble Sort', path: '/visualizer/sorting', difficulty: 'Beginner', duration: '10 min' },
                { name: 'Selection Sort', path: '/visualizer/sorting', difficulty: 'Beginner', duration: '10 min' },
                { name: 'Insertion Sort', path: '/visualizer/sorting', difficulty: 'Beginner', duration: '10 min' },
                { name: 'Merge Sort', path: '/visualizer/sorting', difficulty: 'Intermediate', duration: '20 min' },
                { name: 'Quick Sort', path: '/visualizer/sorting', difficulty: 'Intermediate', duration: '25 min' },
                { name: 'Binary Search', path: '/visualizer/searching', difficulty: 'Beginner', duration: '15 min' },
                { name: 'BFS & DFS', path: '/visualizer/graphs', difficulty: 'Intermediate', duration: '30 min' },
                { name: 'Dijkstra\'s Algorithm', path: '/visualizer/graphs', difficulty: 'Advanced', duration: '35 min' },
            ]
        },
        {
            title: 'Programming Basics',
            description: 'Understand core programming concepts visually',
            icon: '💻',
            topics: [
                { name: 'Variables & Types', path: '/visualizer/variables', difficulty: 'Beginner', duration: '10 min' },
                { name: 'Loops', path: '/visualizer/loops', difficulty: 'Beginner', duration: '15 min' },
                { name: 'Conditionals', path: '/visualizer/conditionals', difficulty: 'Beginner', duration: '12 min' },
                { name: 'Functions', path: '/visualizer/functions', difficulty: 'Beginner', duration: '15 min' },
                { name: 'Recursion', path: '/visualizer/recursion', difficulty: 'Intermediate', duration: '25 min' },
                { name: 'Memory Management', path: '/visualizer/memory', difficulty: 'Advanced', duration: '30 min' },
            ]
        }
    ];

    const learningPaths = [
        {
            title: 'DSA Beginner Path',
            description: 'Start from zero and build a solid foundation in Data Structures & Algorithms',
            progress: 30,
            lessons: 12,
            icon: '🎯',
            color: '#2563eb'
        },
        {
            title: 'Interview Prep',
            description: 'Prepare for technical interviews with commonly asked DSA problems',
            progress: 0,
            lessons: 25,
            icon: '💼',
            color: '#7c3aed'
        },
        {
            title: 'Algorithm Master',
            description: 'Deep dive into advanced algorithms and optimization techniques',
            progress: 0,
            lessons: 18,
            icon: '🏆',
            color: '#ea580c'
        }
    ];

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Beginner': return '#10b981';
            case 'Intermediate': return '#f59e0b';
            case 'Advanced': return '#ef4444';
            default: return '#6b7280';
        }
    };

    return (
        <div className="learn-page">
            <div className="container">
                {/* Page Header */}
                <header className="learn-header">
                    <h1>Learn Programming & DSA</h1>
                    <p>Master data structures and algorithms through interactive visual lessons</p>
                </header>

                {/* Learning Paths */}
                <section className="learning-paths-section">
                    <h2>📚 Learning Paths</h2>
                    <div className="paths-grid">
                        {learningPaths.map((path, index) => (
                            <div
                                key={index}
                                className="path-card card"
                                style={{ '--path-color': path.color }}
                            >
                                <div className="path-icon">{path.icon}</div>
                                <h3>{path.title}</h3>
                                <p>{path.description}</p>
                                <div className="path-meta">
                                    <span className="lessons-count">📖 {path.lessons} lessons</span>
                                    {path.progress > 0 && (
                                        <div className="progress-bar">
                                            <div
                                                className="progress-fill"
                                                style={{ width: `${path.progress}%`, background: path.color }}
                                            ></div>
                                        </div>
                                    )}
                                </div>
                                <button className="btn btn-primary">
                                    {path.progress > 0 ? 'Continue' : 'Start Path'}
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Categories */}
                {categories.map((category, catIndex) => (
                    <section key={catIndex} className="category-section">
                        <div className="category-header">
                            <div className="category-info">
                                <span className="category-icon">{category.icon}</span>
                                <div>
                                    <h2>{category.title}</h2>
                                    <p>{category.description}</p>
                                </div>
                            </div>
                        </div>

                        <div className="topics-grid">
                            {category.topics.map((topic, topicIndex) => (
                                <Link
                                    key={topicIndex}
                                    to={topic.path}
                                    className="topic-card card card-glow"
                                >
                                    <div className="topic-header">
                                        <h3>{topic.name}</h3>
                                        <span
                                            className="difficulty-badge"
                                            style={{
                                                color: getDifficultyColor(topic.difficulty),
                                                borderColor: getDifficultyColor(topic.difficulty),
                                                background: `${getDifficultyColor(topic.difficulty)}20`
                                            }}
                                        >
                                            {topic.difficulty}
                                        </span>
                                    </div>
                                    <div className="topic-footer">
                                        <span className="duration">⏱️ {topic.duration}</span>
                                        <span className="start-btn">
                                            Start
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}

                {/* Quick Start CTA */}
                <section className="quick-start-section">
                    <div className="quick-start-card">
                        <div className="quick-start-content">
                            <h2>🚀 Not Sure Where to Start?</h2>
                            <p>Take our quick assessment to get personalized learning recommendations.</p>
                            <Link to="/quiz" className="btn btn-primary btn-lg">
                                Take Assessment
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Learn;
