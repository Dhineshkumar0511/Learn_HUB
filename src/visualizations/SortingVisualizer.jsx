import { useRef, useEffect, useState, useCallback } from 'react';
import * as d3 from 'd3';
import './Visualizers.css';

const SortingVisualizer = ({ isPlaying, speed, currentStep, setCurrentStep, onComplete }) => {
    const svgRef = useRef(null);
    const [array, setArray] = useState([]);
    const [comparing, setComparing] = useState([]);
    const [swapping, setSwapping] = useState([]);
    const [sorted, setSorted] = useState([]);
    const [algorithm, setAlgorithm] = useState('bubble');
    const [message, setMessage] = useState('Select an algorithm and click Play');
    const [isSorting, setIsSorting] = useState(false);
    const animationRef = useRef(null);

    const algorithms = [
        { id: 'bubble', name: 'Bubble Sort', complexity: 'O(n²)' },
        { id: 'selection', name: 'Selection Sort', complexity: 'O(n²)' },
        { id: 'insertion', name: 'Insertion Sort', complexity: 'O(n²)' },
        { id: 'quick', name: 'Quick Sort', complexity: 'O(n log n)' },
    ];

    // Initialize array
    useEffect(() => {
        generateArray();
    }, []);

    const generateArray = () => {
        const newArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 80) + 10);
        setArray(newArray);
        setComparing([]);
        setSwapping([]);
        setSorted([]);
        setCurrentStep(0);
        setMessage('Array generated. Click Play to start sorting.');
    };

    // Draw visualization
    useEffect(() => {
        if (!svgRef.current || array.length === 0) return;

        const svg = d3.select(svgRef.current);
        const width = 700;
        const height = 300;
        const barWidth = (width - 100) / array.length - 4;

        svg.attr('viewBox', `0 0 ${width} ${height}`);
        svg.selectAll('*').remove();

        // Create bars
        const bars = svg.selectAll('.bar')
            .data(array)
            .enter()
            .append('g')
            .attr('class', 'bar-group');

        bars.append('rect')
            .attr('class', 'bar')
            .attr('x', (d, i) => 50 + i * (barWidth + 4))
            .attr('y', d => height - 50 - d * 2.5)
            .attr('width', barWidth)
            .attr('height', d => d * 2.5)
            .attr('rx', 4)
            .attr('fill', (d, i) => {
                if (sorted.includes(i)) return '#10b981';
                if (swapping.includes(i)) return '#ef4444';
                if (comparing.includes(i)) return '#2563eb';
                return '#374151';
            })
            .style('filter', (d, i) => {
                if (comparing.includes(i) || swapping.includes(i)) {
                    return 'drop-shadow(0 0 10px rgba(37, 99, 235, 0.5))';
                }
                return 'none';
            })
            .transition()
            .duration(100 / speed);

        // Value labels
        bars.append('text')
            .attr('x', (d, i) => 50 + i * (barWidth + 4) + barWidth / 2)
            .attr('y', d => height - 55 - d * 2.5)
            .attr('text-anchor', 'middle')
            .attr('fill', '#9ca3af')
            .attr('font-size', '10px')
            .attr('font-family', 'JetBrains Mono, monospace')
            .text(d => d);

    }, [array, comparing, swapping, sorted, speed]);

    // Bubble Sort Animation
    const bubbleSort = useCallback(async () => {
        const arr = [...array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                setComparing([j, j + 1]);
                setMessage(`Comparing ${arr[j]} and ${arr[j + 1]}`);
                await sleep(500 / speed);

                if (arr[j] > arr[j + 1]) {
                    setSwapping([j, j + 1]);
                    setMessage(`Swapping ${arr[j]} and ${arr[j + 1]}`);
                    await sleep(500 / speed);

                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    setArray([...arr]);
                    setSwapping([]);
                }
                setComparing([]);
                setCurrentStep(prev => prev + 1);
            }
            setSorted(prev => [...prev, n - i - 1]);
        }
        setSorted([...Array(n).keys()]);
        setMessage('Sorting complete! 🎉');
        setIsSorting(false);
        onComplete?.();
    }, [array, speed, setCurrentStep, onComplete]);

    // Selection Sort Animation
    const selectionSort = useCallback(async () => {
        const arr = [...array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            setMessage(`Finding minimum in unsorted portion starting at index ${i}`);

            for (let j = i + 1; j < n; j++) {
                setComparing([minIdx, j]);
                await sleep(300 / speed);

                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                    setMessage(`New minimum found: ${arr[minIdx]}`);
                }
                setCurrentStep(prev => prev + 1);
            }

            if (minIdx !== i) {
                setSwapping([i, minIdx]);
                setMessage(`Swapping ${arr[i]} with ${arr[minIdx]}`);
                await sleep(500 / speed);

                [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
                setArray([...arr]);
                setSwapping([]);
            }

            setComparing([]);
            setSorted(prev => [...prev, i]);
        }

        setSorted([...Array(n).keys()]);
        setMessage('Sorting complete! 🎉');
        setIsSorting(false);
        onComplete?.();
    }, [array, speed, setCurrentStep, onComplete]);

    // Insertion Sort Animation
    const insertionSort = useCallback(async () => {
        const arr = [...array];
        const n = arr.length;
        setSorted([0]);

        for (let i = 1; i < n; i++) {
            const key = arr[i];
            let j = i - 1;
            setMessage(`Inserting ${key} into sorted portion`);
            setComparing([i]);
            await sleep(500 / speed);

            while (j >= 0 && arr[j] > key) {
                setSwapping([j, j + 1]);
                await sleep(300 / speed);

                arr[j + 1] = arr[j];
                setArray([...arr]);
                setCurrentStep(prev => prev + 1);
                j--;
            }

            arr[j + 1] = key;
            setArray([...arr]);
            setSwapping([]);
            setComparing([]);
            setSorted(prev => [...prev, i]);
            await sleep(300 / speed);
        }

        setSorted([...Array(n).keys()]);
        setMessage('Sorting complete! 🎉');
        setIsSorting(false);
        onComplete?.();
    }, [array, speed, setCurrentStep, onComplete]);

    const sleep = (ms) => new Promise(resolve => {
        animationRef.current = setTimeout(resolve, ms);
    });

    const startSorting = () => {
        if (isSorting) return;

        setIsSorting(true);
        setSorted([]);
        setComparing([]);
        setSwapping([]);
        setCurrentStep(0);

        switch (algorithm) {
            case 'bubble':
                bubbleSort();
                break;
            case 'selection':
                selectionSort();
                break;
            case 'insertion':
                insertionSort();
                break;
            default:
                bubbleSort();
        }
    };

    const stopSorting = () => {
        if (animationRef.current) {
            clearTimeout(animationRef.current);
        }
        setIsSorting(false);
        setComparing([]);
        setSwapping([]);
        setMessage('Sorting stopped');
    };

    useEffect(() => {
        if (isPlaying && !isSorting) {
            startSorting();
        } else if (!isPlaying && isSorting) {
            stopSorting();
        }
    }, [isPlaying]);

    return (
        <div className="visualizer-container">
            <div className="visualizer-controls-top">
                <div className="algorithm-selector">
                    {algorithms.map((algo) => (
                        <button
                            key={algo.id}
                            className={`algo-btn ${algorithm === algo.id ? 'active' : ''}`}
                            onClick={() => !isSorting && setAlgorithm(algo.id)}
                            disabled={isSorting}
                        >
                            <span className="algo-name">{algo.name}</span>
                            <span className="algo-complexity">{algo.complexity}</span>
                        </button>
                    ))}
                </div>
                <div className="operation-buttons">
                    <button
                        className="btn btn-secondary btn-sm"
                        onClick={generateArray}
                        disabled={isSorting}
                    >
                        Generate New Array
                    </button>
                    {!isSorting ? (
                        <button className="btn btn-primary btn-sm" onClick={startSorting}>
                            Start Sorting
                        </button>
                    ) : (
                        <button className="btn btn-secondary btn-sm" onClick={stopSorting}>
                            Stop
                        </button>
                    )}
                </div>
            </div>

            <div className="svg-container sorting-container">
                <svg ref={svgRef} width="100%" height="300"></svg>
            </div>

            <div className="visualizer-message">
                <span className="message-icon">💡</span>
                <span className="message-text">{message}</span>
            </div>

            <div className="legend">
                <div className="legend-item">
                    <span className="legend-color" style={{ background: '#374151' }}></span>
                    <span>Unsorted</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ background: '#2563eb' }}></span>
                    <span>Comparing</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ background: '#ef4444' }}></span>
                    <span>Swapping</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color" style={{ background: '#10b981' }}></span>
                    <span>Sorted</span>
                </div>
            </div>
        </div>
    );
};

export default SortingVisualizer;
