import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ArrayVisualizer from '../visualizations/ArrayVisualizer';
import SortingVisualizer from '../visualizations/SortingVisualizer';
import LinkedListVisualizer from '../visualizations/LinkedListVisualizer';
import StackVisualizer from '../visualizations/StackVisualizer';
import './Visualizer.css';

const Visualizer = () => {
    const { topic } = useParams();
    const [selectedTopic, setSelectedTopic] = useState(topic || 'arrays');
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [currentStep, setCurrentStep] = useState(0);

    const topics = [
        { id: 'arrays', name: 'Arrays', icon: '📦', description: 'Learn basic array operations' },
        { id: 'sorting', name: 'Sorting', icon: '📈', description: 'Visualize sorting algorithms' },
        { id: 'linked-lists', name: 'Linked Lists', icon: '🔗', description: 'Understand linked structures' },
        { id: 'stacks', name: 'Stacks', icon: '📚', description: 'LIFO data structure' },
        { id: 'queues', name: 'Queues', icon: '🚶', description: 'FIFO data structure' },
        { id: 'trees', name: 'Trees', icon: '🌳', description: 'Hierarchical data structures' },
        { id: 'graphs', name: 'Graphs', icon: '🕸️', description: 'Network structures' },
        { id: 'searching', name: 'Searching', icon: '🔍', description: 'Search algorithms' },
    ];

    useEffect(() => {
        if (topic) {
            setSelectedTopic(topic);
        }
    }, [topic]);

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleReset = () => {
        setIsPlaying(false);
        setCurrentStep(0);
    };
    const handleStep = () => {
        setCurrentStep(prev => prev + 1);
    };

    const renderVisualizer = () => {
        const props = {
            isPlaying,
            speed,
            currentStep,
            setCurrentStep,
            onComplete: () => setIsPlaying(false)
        };

        switch (selectedTopic) {
            case 'arrays':
                return <ArrayVisualizer {...props} />;
            case 'sorting':
                return <SortingVisualizer {...props} />;
            case 'linked-lists':
                return <LinkedListVisualizer {...props} />;
            case 'stacks':
                return <StackVisualizer {...props} />;
            default:
                return <ArrayVisualizer {...props} />;
        }
    };

    const currentTopic = topics.find(t => t.id === selectedTopic);

    return (
        <div className="visualizer-page">
            {/* Sidebar */}
            <aside className="visualizer-sidebar">
                <div className="sidebar-header">
                    <h3>📚 Topics</h3>
                </div>
                <nav className="sidebar-nav">
                    {topics.map((t) => (
                        <button
                            key={t.id}
                            className={`sidebar-item ${selectedTopic === t.id ? 'active' : ''}`}
                            onClick={() => {
                                setSelectedTopic(t.id);
                                handleReset();
                            }}
                        >
                            <span className="sidebar-icon">{t.icon}</span>
                            <div className="sidebar-text">
                                <span className="sidebar-name">{t.name}</span>
                                <span className="sidebar-desc">{t.description}</span>
                            </div>
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="visualizer-main">
                {/* Header */}
                <header className="visualizer-header">
                    <div className="header-info">
                        <span className="topic-icon">{currentTopic?.icon}</span>
                        <div>
                            <h1>{currentTopic?.name}</h1>
                            <p>{currentTopic?.description}</p>
                        </div>
                    </div>
                </header>

                {/* Visualization Area */}
                <div className="visualization-area">
                    {renderVisualizer()}
                </div>

                {/* Controls */}
                <div className="controls-bar">
                    <div className="controls-left">
                        <button
                            className="control-btn"
                            onClick={handleReset}
                            title="Reset"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                <path d="M3 3v5h5" />
                            </svg>
                        </button>

                        <button
                            className="control-btn step-btn"
                            onClick={handleStep}
                            disabled={isPlaying}
                            title="Step Forward"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polygon points="5 4 15 12 5 20 5 4" />
                                <line x1="19" y1="5" x2="19" y2="19" />
                            </svg>
                        </button>

                        {isPlaying ? (
                            <button
                                className="control-btn play-btn active"
                                onClick={handlePause}
                                title="Pause"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <rect x="6" y="4" width="4" height="16" />
                                    <rect x="14" y="4" width="4" height="16" />
                                </svg>
                            </button>
                        ) : (
                            <button
                                className="control-btn play-btn"
                                onClick={handlePlay}
                                title="Play"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                            </button>
                        )}
                    </div>

                    <div className="controls-center">
                        <span className="step-indicator">Step: {currentStep}</span>
                    </div>

                    <div className="controls-right">
                        <label className="speed-control">
                            <span>Speed:</span>
                            <input
                                type="range"
                                min="0.5"
                                max="3"
                                step="0.5"
                                value={speed}
                                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                            />
                            <span className="speed-value">{speed}x</span>
                        </label>
                    </div>
                </div>

                {/* Code Panel */}
                <div className="code-panel">
                    <div className="panel-header">
                        <div className="panel-tabs">
                            <button className="panel-tab active">Code</button>
                            <button className="panel-tab">Explanation</button>
                            <button className="panel-tab">Complexity</button>
                        </div>
                    </div>
                    <div className="panel-content">
                        <pre className="code-block">
                            <code>
                                {selectedTopic === 'sorting' ? `// Bubble Sort Algorithm
function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}` : selectedTopic === 'arrays' ? `// Array Operations
let arr = [5, 3, 8, 1, 9];

// Access element
let first = arr[0];  // 5

// Insert at end
arr.push(7);  // [5, 3, 8, 1, 9, 7]

// Insert at beginning
arr.unshift(2);  // [2, 5, 3, 8, 1, 9, 7]

// Remove from end
arr.pop();  // [2, 5, 3, 8, 1, 9]

// Find element
let index = arr.indexOf(8);  // 3` : selectedTopic === 'linked-lists' ? `// Linked List Node
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Linked List
class LinkedList {
    constructor() {
        this.head = null;
    }
    
    append(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.next) {
            current = current.next;
        }
        current.next = newNode;
    }
}` : selectedTopic === 'stacks' ? `// Stack Implementation
class Stack {
    constructor() {
        this.items = [];
    }
    
    push(element) {
        this.items.push(element);
    }
    
    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }
    
    peek() {
        return this.items[this.items.length - 1];
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
}` : `// Select a topic to see code`}
                            </code>
                        </pre>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Visualizer;
