import { useState } from 'react';
import Editor from '@monaco-editor/react';
import './Practice.css';

const Practice = () => {
    const [code, setCode] = useState(`// Welcome to Code Playground!
// Write your code here and see it visualized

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
}

// Test the function
let testArray = [64, 34, 25, 12, 22, 11, 90];
console.log("Original:", testArray);
console.log("Sorted:", bubbleSort([...testArray]));
`);
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);

    const challenges = [
        {
            id: 1,
            title: 'Reverse an Array',
            difficulty: 'Easy',
            description: 'Write a function to reverse an array in-place.',
            template: `function reverseArray(arr) {
    // Your code here
    
    return arr;
}

// Test
console.log(reverseArray([1, 2, 3, 4, 5]));
// Expected: [5, 4, 3, 2, 1]`,
        },
        {
            id: 2,
            title: 'Find Maximum Element',
            difficulty: 'Easy',
            description: 'Find the maximum element in an array without using built-in functions.',
            template: `function findMax(arr) {
    // Your code here
    
}

// Test
console.log(findMax([3, 7, 2, 9, 1]));
// Expected: 9`,
        },
        {
            id: 3,
            title: 'Two Sum',
            difficulty: 'Medium',
            description: 'Find two numbers that add up to a target value and return their indices.',
            template: `function twoSum(nums, target) {
    // Your code here
    
}

// Test
console.log(twoSum([2, 7, 11, 15], 9));
// Expected: [0, 1]`,
        },
        {
            id: 4,
            title: 'Valid Parentheses',
            difficulty: 'Medium',
            description: 'Check if a string of parentheses is balanced.',
            template: `function isValid(s) {
    // Your code here
    
}

// Test
console.log(isValid("()[]{}"));  // Expected: true
console.log(isValid("([)]"));    // Expected: false`,
        },
    ];

    const handleRunCode = () => {
        setIsRunning(true);
        setOutput('');

        try {
            // Capture console.log output
            let capturedOutput = [];
            const originalLog = console.log;
            console.log = (...args) => {
                capturedOutput.push(args.map(arg =>
                    typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                ).join(' '));
            };

            // Execute code
            eval(code);

            // Restore console.log
            console.log = originalLog;

            setOutput(capturedOutput.join('\n') || 'Code executed successfully (no output)');
        } catch (error) {
            setOutput(`Error: ${error.message}`);
        }

        setIsRunning(false);
    };

    const handleLoadChallenge = (challenge) => {
        setCode(challenge.template);
        setOutput('');
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return '#10b981';
            case 'Medium': return '#f59e0b';
            case 'Hard': return '#ef4444';
            default: return '#6b7280';
        }
    };

    return (
        <div className="practice-page">
            <div className="practice-container">
                {/* Challenges Sidebar */}
                <aside className="challenges-sidebar">
                    <div className="sidebar-header">
                        <h3>🎯 Challenges</h3>
                    </div>
                    <div className="challenges-list">
                        {challenges.map((challenge) => (
                            <button
                                key={challenge.id}
                                className="challenge-item"
                                onClick={() => handleLoadChallenge(challenge)}
                            >
                                <div className="challenge-info">
                                    <span className="challenge-title">{challenge.title}</span>
                                    <span
                                        className="challenge-difficulty"
                                        style={{ color: getDifficultyColor(challenge.difficulty) }}
                                    >
                                        {challenge.difficulty}
                                    </span>
                                </div>
                                <p className="challenge-desc">{challenge.description}</p>
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Main Editor Area */}
                <main className="editor-main">
                    <div className="editor-header">
                        <h2>💻 Code Playground</h2>
                        <div className="editor-actions">
                            <button
                                className="btn btn-primary"
                                onClick={handleRunCode}
                                disabled={isRunning}
                            >
                                {isRunning ? (
                                    <>Running...</>
                                ) : (
                                    <>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                            <polygon points="5 3 19 12 5 21 5 3" />
                                        </svg>
                                        Run Code
                                    </>
                                )}
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setCode('')}
                            >
                                Clear
                            </button>
                        </div>
                    </div>

                    <div className="editor-content">
                        <div className="code-editor">
                            <Editor
                                height="100%"
                                defaultLanguage="javascript"
                                theme="vs-dark"
                                value={code}
                                onChange={(value) => setCode(value || '')}
                                options={{
                                    minimap: { enabled: false },
                                    fontSize: 14,
                                    fontFamily: 'JetBrains Mono, monospace',
                                    padding: { top: 16 },
                                    lineNumbers: 'on',
                                    roundedSelection: true,
                                    scrollBeyondLastLine: false,
                                    automaticLayout: true,
                                }}
                            />
                        </div>

                        <div className="output-panel">
                            <div className="output-header">
                                <span>📋 Output</span>
                            </div>
                            <pre className="output-content">
                                {output || 'Run your code to see output here...'}
                            </pre>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Practice;
