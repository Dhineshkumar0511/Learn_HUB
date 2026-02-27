import { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import './Visualizers.css';

const StackVisualizer = ({ isPlaying, speed, currentStep, setCurrentStep, onComplete }) => {
    const svgRef = useRef(null);
    const [stack, setStack] = useState([5, 10, 15, 20]);
    const [inputValue, setInputValue] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [message, setMessage] = useState('Stack follows LIFO - Last In, First Out');
    const [animatingPush, setAnimatingPush] = useState(false);
    const [animatingPop, setAnimatingPop] = useState(false);

    const boxWidth = 100;
    const boxHeight = 50;
    const maxStackSize = 8;

    useEffect(() => {
        if (!svgRef.current) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll('*').remove();

        const width = 300;
        const height = 400;
        const baseY = height - 50;

        svg.attr('viewBox', `0 0 ${width} ${height}`);

        // Draw stack container
        const centerX = width / 2;

        // Stack base
        svg.append('rect')
            .attr('x', centerX - boxWidth / 2 - 5)
            .attr('y', baseY)
            .attr('width', boxWidth + 10)
            .attr('height', 10)
            .attr('fill', '#374151')
            .attr('rx', 2);

        // Stack side walls
        svg.append('rect')
            .attr('x', centerX - boxWidth / 2 - 8)
            .attr('y', baseY - maxStackSize * boxHeight)
            .attr('width', 5)
            .attr('height', maxStackSize * boxHeight + 10)
            .attr('fill', '#374151')
            .attr('rx', 2);

        svg.append('rect')
            .attr('x', centerX + boxWidth / 2 + 3)
            .attr('y', baseY - maxStackSize * boxHeight)
            .attr('width', 5)
            .attr('height', maxStackSize * boxHeight + 10)
            .attr('fill', '#374151')
            .attr('rx', 2);

        // Draw stack elements
        const elements = svg.selectAll('.stack-element')
            .data(stack)
            .enter()
            .append('g')
            .attr('class', 'stack-element')
            .attr('transform', (d, i) => {
                const y = baseY - (i + 1) * boxHeight;
                return `translate(${centerX - boxWidth / 2}, ${y})`;
            });

        elements.append('rect')
            .attr('width', boxWidth)
            .attr('height', boxHeight - 4)
            .attr('rx', 8)
            .attr('fill', (d, i) => {
                if (i === stack.length - 1) return '#2563eb';
                return '#1f2937';
            })
            .attr('stroke', (d, i) => {
                if (i === stack.length - 1) return '#3b82f6';
                return '#374151';
            })
            .attr('stroke-width', 2)
            .style('filter', (d, i) => i === stack.length - 1 ? 'drop-shadow(0 0 10px rgba(37, 99, 235, 0.5))' : 'none');

        elements.append('text')
            .attr('x', boxWidth / 2)
            .attr('y', boxHeight / 2)
            .attr('text-anchor', 'middle')
            .attr('fill', '#fff')
            .attr('font-family', 'JetBrains Mono, monospace')
            .attr('font-size', '18px')
            .attr('font-weight', '600')
            .text(d => d);

        // TOP indicator
        if (stack.length > 0) {
            const topY = baseY - stack.length * boxHeight + boxHeight / 2 - 2;

            svg.append('line')
                .attr('x1', centerX + boxWidth / 2 + 20)
                .attr('y1', topY)
                .attr('x2', centerX + boxWidth / 2 + 50)
                .attr('y2', topY)
                .attr('stroke', '#10b981')
                .attr('stroke-width', 2)
                .attr('marker-end', 'url(#topArrow)');

            svg.append('text')
                .attr('x', centerX + boxWidth / 2 + 55)
                .attr('y', topY + 5)
                .attr('fill', '#10b981')
                .attr('font-family', 'JetBrains Mono, monospace')
                .attr('font-size', '14px')
                .attr('font-weight', '600')
                .text('TOP');

            // Arrow marker
            svg.append('defs').append('marker')
                .attr('id', 'topArrow')
                .attr('viewBox', '0 -5 10 10')
                .attr('refX', 0)
                .attr('refY', 0)
                .attr('markerWidth', 6)
                .attr('markerHeight', 6)
                .attr('orient', 'auto')
                .append('path')
                .attr('d', 'M 10,-5 L 0,0 L 10,5')
                .attr('fill', '#10b981');
        }

        // Empty stack indicator
        if (stack.length === 0) {
            svg.append('text')
                .attr('x', centerX)
                .attr('y', baseY - 100)
                .attr('text-anchor', 'middle')
                .attr('fill', '#6b7280')
                .attr('font-family', 'Inter, sans-serif')
                .attr('font-size', '16px')
                .text('Stack is empty');
        }

    }, [stack, highlightedIndex, speed]);

    const handlePush = () => {
        if (stack.length >= maxStackSize) {
            setMessage('Stack Overflow! Maximum size reached.');
            return;
        }

        const value = parseInt(inputValue) || Math.floor(Math.random() * 99) + 1;
        setMessage(`Pushing ${value} onto the stack...`);
        setAnimatingPush(true);

        setTimeout(() => {
            setStack([...stack, value]);
            setMessage(`Pushed ${value} - it's now at the TOP`);
            setInputValue('');
            setAnimatingPush(false);
        }, 400 / speed);
    };

    const handlePop = () => {
        if (stack.length === 0) {
            setMessage('Stack Underflow! Stack is empty.');
            return;
        }

        const value = stack[stack.length - 1];
        setMessage(`Popping ${value} from the TOP...`);
        setAnimatingPop(true);

        setTimeout(() => {
            setStack(stack.slice(0, -1));
            setMessage(`Popped ${value} from the stack`);
            setAnimatingPop(false);
        }, 400 / speed);
    };

    const handlePeek = () => {
        if (stack.length === 0) {
            setMessage('Stack is empty - nothing to peek!');
            return;
        }

        const value = stack[stack.length - 1];
        setMessage(`👀 Peek: TOP element is ${value}`);
    };

    const handleClear = () => {
        setStack([]);
        setMessage('Stack cleared');
    };

    const handleReset = () => {
        setStack([5, 10, 15, 20]);
        setMessage('Stack reset to initial state');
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
                    <button className="btn btn-primary btn-sm" onClick={handlePush} disabled={animatingPush || animatingPop}>
                        Push
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={handlePop} disabled={animatingPush || animatingPop}>
                        Pop
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={handlePeek}>
                        Peek
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={handleClear}>
                        Clear
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={handleReset}>
                        Reset
                    </button>
                </div>
            </div>

            <div className="svg-container stack-container">
                <svg ref={svgRef} width="100%" height="400"></svg>
            </div>

            <div className="visualizer-message">
                <span className="message-icon">💡</span>
                <span className="message-text">{message}</span>
            </div>

            <div className="stack-info">
                <div className="info-item">
                    <span className="info-label">Size:</span>
                    <span className="info-value">{stack.length}</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Capacity:</span>
                    <span className="info-value">{maxStackSize}</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Top:</span>
                    <span className="info-value">{stack.length > 0 ? stack[stack.length - 1] : 'null'}</span>
                </div>
            </div>
        </div>
    );
};

export default StackVisualizer;
