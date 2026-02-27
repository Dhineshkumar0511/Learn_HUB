import { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import './Visualizers.css';

const LinkedListVisualizer = ({ isPlaying, speed, currentStep, setCurrentStep, onComplete }) => {
    const svgRef = useRef(null);
    const [nodes, setNodes] = useState([
        { id: 1, value: 10 },
        { id: 2, value: 20 },
        { id: 3, value: 30 },
        { id: 4, value: 40 },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [highlightedNode, setHighlightedNode] = useState(-1);
    const [message, setMessage] = useState('Click on operations to visualize linked list');

    const nodeRadius = 30;
    const nodeGap = 120;
    const padding = 60;

    useEffect(() => {
        if (!svgRef.current) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll('*').remove();

        const width = Math.max(nodes.length * nodeGap + padding * 2, 500);
        const height = 200;

        svg.attr('viewBox', `0 0 ${width} ${height}`);

        // Draw arrows (links)
        nodes.forEach((node, i) => {
            if (i < nodes.length - 1) {
                const x1 = padding + i * nodeGap + nodeRadius;
                const x2 = padding + (i + 1) * nodeGap - nodeRadius;
                const y = height / 2;

                // Arrow line
                svg.append('line')
                    .attr('x1', x1 + 10)
                    .attr('y1', y)
                    .attr('x2', x2 - 10)
                    .attr('y2', y)
                    .attr('stroke', '#6b7280')
                    .attr('stroke-width', 2)
                    .attr('marker-end', 'url(#arrowhead)');
            }
        });

        // Arrow marker definition
        svg.append('defs').append('marker')
            .attr('id', 'arrowhead')
            .attr('viewBox', '0 -5 10 10')
            .attr('refX', 5)
            .attr('refY', 0)
            .attr('markerWidth', 6)
            .attr('markerHeight', 6)
            .attr('orient', 'auto')
            .append('path')
            .attr('d', 'M 0,-5 L 10,0 L 0,5')
            .attr('fill', '#6b7280');

        // Draw nodes
        const nodeGroups = svg.selectAll('.node')
            .data(nodes)
            .enter()
            .append('g')
            .attr('class', 'node-group')
            .attr('transform', (d, i) => `translate(${padding + i * nodeGap}, ${height / 2})`);

        // Node circles
        nodeGroups.append('circle')
            .attr('r', nodeRadius)
            .attr('fill', (d, i) => i === highlightedNode ? '#2563eb' : '#1f2937')
            .attr('stroke', (d, i) => i === highlightedNode ? '#3b82f6' : '#374151')
            .attr('stroke-width', 3)
            .style('filter', (d, i) => i === highlightedNode ? 'drop-shadow(0 0 15px rgba(37, 99, 235, 0.6))' : 'none')
            .transition()
            .duration(300 / speed);

        // Node values
        nodeGroups.append('text')
            .attr('text-anchor', 'middle')
            .attr('dy', 6)
            .attr('fill', '#fff')
            .attr('font-family', 'JetBrains Mono, monospace')
            .attr('font-size', '16px')
            .attr('font-weight', '600')
            .text(d => d.value);

        // Node labels (head/tail)
        nodeGroups.append('text')
            .attr('text-anchor', 'middle')
            .attr('y', -nodeRadius - 15)
            .attr('fill', '#9ca3af')
            .attr('font-size', '12px')
            .attr('font-family', 'JetBrains Mono, monospace')
            .text((d, i) => {
                if (i === 0) return 'HEAD';
                if (i === nodes.length - 1) return 'TAIL';
                return '';
            });

        // NULL pointer at end
        if (nodes.length > 0) {
            const lastX = padding + (nodes.length - 1) * nodeGap + nodeRadius + 10;
            svg.append('line')
                .attr('x1', lastX)
                .attr('y1', height / 2)
                .attr('x2', lastX + 40)
                .attr('y2', height / 2)
                .attr('stroke', '#6b7280')
                .attr('stroke-width', 2);

            svg.append('text')
                .attr('x', lastX + 50)
                .attr('y', height / 2 + 5)
                .attr('fill', '#ef4444')
                .attr('font-family', 'JetBrains Mono, monospace')
                .attr('font-size', '14px')
                .attr('font-weight', '600')
                .text('NULL');
        }

    }, [nodes, highlightedNode, speed]);

    const handleAppend = () => {
        const value = parseInt(inputValue) || Math.floor(Math.random() * 99) + 1;
        const newId = nodes.length > 0 ? Math.max(...nodes.map(n => n.id)) + 1 : 1;

        setMessage(`Traversing to tail to append ${value}...`);

        // Animate traversal
        let i = 0;
        const traverse = setInterval(() => {
            setHighlightedNode(i);
            i++;
            if (i >= nodes.length) {
                clearInterval(traverse);
                setTimeout(() => {
                    setNodes([...nodes, { id: newId, value }]);
                    setHighlightedNode(nodes.length);
                    setMessage(`Added ${value} at the end`);
                    setInputValue('');
                    setTimeout(() => setHighlightedNode(-1), 500);
                }, 300 / speed);
            }
        }, 400 / speed);
    };

    const handlePrepend = () => {
        const value = parseInt(inputValue) || Math.floor(Math.random() * 99) + 1;
        const newId = nodes.length > 0 ? Math.max(...nodes.map(n => n.id)) + 1 : 1;

        setMessage(`Adding ${value} at the beginning...`);
        setHighlightedNode(0);

        setTimeout(() => {
            setNodes([{ id: newId, value }, ...nodes]);
            setMessage(`Added ${value} as new HEAD`);
            setInputValue('');
            setTimeout(() => setHighlightedNode(-1), 500);
        }, 500 / speed);
    };

    const handleDeleteHead = () => {
        if (nodes.length === 0) {
            setMessage('List is empty!');
            return;
        }

        const removed = nodes[0].value;
        setMessage(`Removing HEAD node with value ${removed}...`);
        setHighlightedNode(0);

        setTimeout(() => {
            setNodes(nodes.slice(1));
            setMessage(`Removed ${removed} from the list`);
            setHighlightedNode(-1);
        }, 500 / speed);
    };

    const handleDeleteTail = () => {
        if (nodes.length === 0) {
            setMessage('List is empty!');
            return;
        }

        const removed = nodes[nodes.length - 1].value;
        setMessage(`Traversing to tail to remove ${removed}...`);

        let i = 0;
        const traverse = setInterval(() => {
            setHighlightedNode(i);
            i++;
            if (i >= nodes.length) {
                clearInterval(traverse);
                setTimeout(() => {
                    setNodes(nodes.slice(0, -1));
                    setMessage(`Removed ${removed} from the list`);
                    setHighlightedNode(-1);
                }, 300 / speed);
            }
        }, 400 / speed);
    };

    const handleReset = () => {
        setNodes([
            { id: 1, value: 10 },
            { id: 2, value: 20 },
            { id: 3, value: 30 },
            { id: 4, value: 40 },
        ]);
        setHighlightedNode(-1);
        setMessage('List reset to initial state');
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
                    <button className="btn btn-primary btn-sm" onClick={handleAppend}>Append</button>
                    <button className="btn btn-primary btn-sm" onClick={handlePrepend}>Prepend</button>
                    <button className="btn btn-secondary btn-sm" onClick={handleDeleteHead}>Delete Head</button>
                    <button className="btn btn-secondary btn-sm" onClick={handleDeleteTail}>Delete Tail</button>
                    <button className="btn btn-secondary btn-sm" onClick={handleReset}>Reset</button>
                </div>
            </div>

            <div className="svg-container linked-list-container">
                <svg ref={svgRef} width="100%" height="200"></svg>
            </div>

            <div className="visualizer-message">
                <span className="message-icon">💡</span>
                <span className="message-text">{message}</span>
            </div>
        </div>
    );
};

export default LinkedListVisualizer;
