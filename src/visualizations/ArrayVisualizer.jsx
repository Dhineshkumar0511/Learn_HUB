import { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import './Visualizers.css';

const ArrayVisualizer = ({ isPlaying, speed, currentStep, setCurrentStep, onComplete }) => {
    const svgRef = useRef(null);
    const [array, setArray] = useState([5, 3, 8, 1, 9, 2, 7, 4]);
    const [inputValue, setInputValue] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [operation, setOperation] = useState('');
    const [message, setMessage] = useState('Click on operations to visualize');

    const boxWidth = 60;
    const boxHeight = 60;
    const gap = 10;
    const padding = 40;

    useEffect(() => {
        if (!svgRef.current) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll('*').remove();

        const width = array.length * (boxWidth + gap) + padding * 2;
        const height = 200;

        svg.attr('width', width).attr('height', height);

        // Draw array boxes
        const boxes = svg.selectAll('.array-box')
            .data(array)
            .enter()
            .append('g')
            .attr('class', 'array-box-group')
            .attr('transform', (d, i) => `translate(${padding + i * (boxWidth + gap)}, 70)`);

        // Box rectangles
        boxes.append('rect')
            .attr('class', 'array-box-rect')
            .attr('width', boxWidth)
            .attr('height', boxHeight)
            .attr('rx', 8)
            .attr('fill', (d, i) => i === highlightedIndex ? '#2563eb' : '#1f2937')
            .attr('stroke', (d, i) => i === highlightedIndex ? '#3b82f6' : '#374151')
            .attr('stroke-width', 2)
            .style('filter', (d, i) => i === highlightedIndex ? 'drop-shadow(0 0 10px rgba(37, 99, 235, 0.5))' : 'none')
            .transition()
            .duration(300 / speed)
            .attr('transform', 'scale(1)')
            .style('opacity', 1);

        // Box text
        boxes.append('text')
            .attr('class', 'array-box-text')
            .attr('x', boxWidth / 2)
            .attr('y', boxHeight / 2 + 6)
            .attr('text-anchor', 'middle')
            .attr('fill', '#fff')
            .attr('font-family', 'JetBrains Mono, monospace')
            .attr('font-size', '18px')
            .attr('font-weight', '600')
            .text(d => d);

        // Index labels
        boxes.append('text')
            .attr('class', 'array-index')
            .attr('x', boxWidth / 2)
            .attr('y', boxHeight + 25)
            .attr('text-anchor', 'middle')
            .attr('fill', '#6b7280')
            .attr('font-family', 'JetBrains Mono, monospace')
            .attr('font-size', '12px')
            .text((d, i) => `[${i}]`);

    }, [array, highlightedIndex, speed]);

    const handlePush = () => {
        const value = parseInt(inputValue) || Math.floor(Math.random() * 99) + 1;
        setMessage(`Pushing ${value} to end of array...`);
        setHighlightedIndex(array.length);

        setTimeout(() => {
            setArray([...array, value]);
            setMessage(`Added ${value} at index ${array.length}`);
            setInputValue('');
        }, 500 / speed);
    };

    const handlePop = () => {
        if (array.length === 0) {
            setMessage('Array is empty!');
            return;
        }
        const removed = array[array.length - 1];
        setMessage(`Removing ${removed} from end...`);
        setHighlightedIndex(array.length - 1);

        setTimeout(() => {
            setArray(array.slice(0, -1));
            setMessage(`Removed ${removed} from array`);
            setHighlightedIndex(-1);
        }, 500 / speed);
    };

    const handleUnshift = () => {
        const value = parseInt(inputValue) || Math.floor(Math.random() * 99) + 1;
        setMessage(`Adding ${value} to beginning...`);
        setHighlightedIndex(0);

        setTimeout(() => {
            setArray([value, ...array]);
            setMessage(`Added ${value} at index 0`);
            setInputValue('');
        }, 500 / speed);
    };

    const handleShift = () => {
        if (array.length === 0) {
            setMessage('Array is empty!');
            return;
        }
        const removed = array[0];
        setMessage(`Removing ${removed} from beginning...`);
        setHighlightedIndex(0);

        setTimeout(() => {
            setArray(array.slice(1));
            setMessage(`Removed ${removed} from array`);
            setHighlightedIndex(-1);
        }, 500 / speed);
    };

    const handleReset = () => {
        setArray([5, 3, 8, 1, 9, 2, 7, 4]);
        setHighlightedIndex(-1);
        setMessage('Array reset to initial state');
    };

    const handleRandomize = () => {
        const newArray = Array.from({ length: 8 }, () => Math.floor(Math.random() * 99) + 1);
        setArray(newArray);
        setHighlightedIndex(-1);
        setMessage('Array randomized');
    };

    return (
        <div className="visualizer-container">
            <div className="visualizer-controls-top">
                <div className="input-group-inline">
                    <input
                        type="number"
                        className="input small"
                        placeholder="Value"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        min="1"
                        max="99"
                    />
                </div>
                <div className="operation-buttons">
                    <button className="btn btn-primary btn-sm" onClick={handlePush}>Push</button>
                    <button className="btn btn-secondary btn-sm" onClick={handlePop}>Pop</button>
                    <button className="btn btn-primary btn-sm" onClick={handleUnshift}>Unshift</button>
                    <button className="btn btn-secondary btn-sm" onClick={handleShift}>Shift</button>
                    <button className="btn btn-secondary btn-sm" onClick={handleRandomize}>Random</button>
                    <button className="btn btn-secondary btn-sm" onClick={handleReset}>Reset</button>
                </div>
            </div>

            <div className="svg-container">
                <svg ref={svgRef}></svg>
            </div>

            <div className="visualizer-message">
                <span className="message-icon">💡</span>
                <span className="message-text">{message}</span>
            </div>
        </div>
    );
};

export default ArrayVisualizer;
