import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const features = [
        {
            icon: '🎨',
            title: 'Visual Learning',
            description: 'See how data structures work through beautiful, animated visualizations that make complex concepts simple.'
        },
        {
            icon: '🎮',
            title: 'Interactive Controls',
            description: 'Play, pause, step through, and control the speed of animations to learn at your own pace.'
        },
        {
            icon: '💻',
            title: 'Code Playground',
            description: 'Write and execute code in real-time. Watch how each line affects the data structure.'
        },
        {
            icon: '📊',
            title: 'Progress Tracking',
            description: 'Track your learning journey with detailed progress reports and achievements.'
        },
        {
            icon: '🧠',
            title: 'Quizzes & Challenges',
            description: 'Test your knowledge with interactive quizzes and coding challenges after each lesson.'
        },
        {
            icon: '🚀',
            title: 'Step-by-Step',
            description: 'Follow along with detailed explanations as algorithms execute one step at a time.'
        }
    ];

    const topics = [
        { name: 'Arrays', icon: '📦', color: '#2563eb', path: '/visualizer/arrays' },
        { name: 'Linked Lists', icon: '🔗', color: '#7c3aed', path: '/visualizer/linked-lists' },
        { name: 'Stacks', icon: '📚', color: '#059669', path: '/visualizer/stacks' },
        { name: 'Queues', icon: '🚶', color: '#dc2626', path: '/visualizer/queues' },
        { name: 'Trees', icon: '🌳', color: '#ea580c', path: '/visualizer/trees' },
        { name: 'Graphs', icon: '🕸️', color: '#0891b2', path: '/visualizer/graphs' },
        { name: 'Sorting', icon: '📈', color: '#c026d3', path: '/visualizer/sorting' },
        { name: 'Searching', icon: '🔍', color: '#4f46e5', path: '/visualizer/searching' },
    ];

    const stats = [
        { value: '50+', label: 'Visualizations' },
        { value: '100+', label: 'Exercises' },
        { value: '1000+', label: 'Users' },
        { value: '4.9', label: 'Rating' },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="hero-grid"></div>
                    <div className="hero-glow"></div>
                    <div className="floating-elements">
                        <div className="floating-box box-1">[ ]</div>
                        <div className="floating-box box-2">{ }</div>
                        <div className="floating-box box-3">&lt;/&gt;</div>
                        <div className="floating-box box-4">( )</div>
                    </div>
                </div>

                <div className="hero-content container">
                    <div className="hero-badge animate-fade-in">
                        <span className="badge badge-primary">🚀 Visual Learning Platform</span>
                    </div>

                    <h1 className="hero-title animate-fade-in-up">
                        Master <span className="text-gradient">Programming</span> &
                        <span className="text-gradient"> DSA</span> Visually
                    </h1>

                    <p className="hero-description animate-fade-in-up">
                        Learn Data Structures and Algorithms through interactive visualizations.
                        Watch code execute step-by-step, understand concepts deeply, and remember
                        what you learn. Because <strong>what you see, you remember.</strong>
                    </p>

                    <div className="hero-actions animate-fade-in-up">
                        <Link to="/visualizer" className="btn btn-primary btn-lg">
                            <span>Start Visualizing</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                        <Link to="/learn" className="btn btn-secondary btn-lg">
                            Explore Topics
                        </Link>
                    </div>

                    <div className="hero-stats">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-item">
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="code-preview">
                        <div className="preview-header">
                            <div className="preview-dots">
                                <span></span><span></span><span></span>
                            </div>
                            <span className="preview-title">bubble_sort.py</span>
                        </div>
                        <pre className="preview-code">
                            <code>
                                {`def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr`}
                            </code>
                        </pre>
                    </div>

                    <div className="visualization-preview">
                        <div className="array-boxes">
                            {[64, 34, 25, 12, 22, 11, 90].map((num, i) => (
                                <div
                                    key={i}
                                    className={`array-box ${i < 2 ? 'comparing' : ''}`}
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                >
                                    {num}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Why CodeViz?</span>
                        <h2>Learn Smarter, Not Harder</h2>
                        <p>Our platform is designed to make complex concepts simple through visual learning.</p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card card card-glow"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Topics Section */}
            <section className="topics-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">📚 Topics</span>
                        <h2>What Would You Like to Learn?</h2>
                        <p>Choose from a wide range of data structures and algorithms.</p>
                    </div>

                    <div className="topics-grid">
                        {topics.map((topic, index) => (
                            <Link
                                key={index}
                                to={topic.path}
                                className="topic-card"
                                style={{ '--topic-color': topic.color }}
                            >
                                <div className="topic-icon">{topic.icon}</div>
                                <span className="topic-name">{topic.name}</span>
                                <svg className="topic-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <div className="cta-content">
                            <h2>Ready to Start Your Journey?</h2>
                            <p>Join thousands of learners who are mastering DSA through visual learning.</p>
                            <Link to="/visualizer" className="btn btn-primary btn-lg">
                                Start Learning Now
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <div className="cta-decoration">
                            <div className="cta-circles">
                                <div className="circle"></div>
                                <div className="circle"></div>
                                <div className="circle"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
