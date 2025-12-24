import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Section } from './Section';
import { Play, RotateCcw, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { NodeType, GraphNode, TrainingMetric } from '../types';

// Constants for simulation
const NODE_COUNT = 30;
const EPOCHS = 40;
const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;

export const Simulation: React.FC = () => {
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [metrics, setMetrics] = useState<TrainingMetric[]>([]);
  const [isTraining, setIsTraining] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const animationRef = useRef<number>();

  // Initialize random graph
  const initGraph = useCallback(() => {
    const newNodes: GraphNode[] = [];
    
    // Create nodes with random positions but biased towards clusters
    for (let i = 0; i < NODE_COUNT; i++) {
      // 20% illicit (cluster 1), 80% licit (cluster 2 & 3)
      const isIllicit = Math.random() < 0.2;
      let cx, cy;
      
      if (isIllicit) {
        cx = CANVAS_WIDTH * 0.8; 
        cy = CANVAS_HEIGHT * 0.2;
      } else {
        cx = CANVAS_WIDTH * 0.3;
        cy = CANVAS_HEIGHT * 0.7;
        // Add spread
        if (Math.random() > 0.5) cx += 100;
      }

      newNodes.push({
        id: i,
        x: cx + (Math.random() - 0.5) * 150,
        y: cy + (Math.random() - 0.5) * 150,
        type: isIllicit ? NodeType.ILLICIT : NodeType.LICIT,
        connections: [],
        riskScore: 0.5 // Start neutral
      });
    }

    // Create edges (simple distance based)
    newNodes.forEach((node, idx) => {
      newNodes.forEach((target, tIdx) => {
        if (idx !== tIdx) {
          const dist = Math.hypot(node.x - target.x, node.y - target.y);
          if (dist < 80) {
            // Add connection if close enough
            if (!node.connections.includes(target.id)) {
               node.connections.push(target.id);
            }
          }
        }
      });
    });

    setNodes(newNodes);
    setMetrics([]);
    setEpoch(0);
  }, []);

  useEffect(() => {
    initGraph();
  }, [initGraph]);

  const startTraining = () => {
    if (isTraining) return;
    setIsTraining(true);
    setEpoch(0);
    setMetrics([]);
    
    // Reset scores
    setNodes(prev => prev.map(n => ({ ...n, riskScore: 0.5 })));
  };

  const stopTraining = () => {
    setIsTraining(false);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  useEffect(() => {
    let lastTime = 0;
    const animate = (time: number) => {
      if (!isTraining) return;
      if (time - lastTime < 100) { // Throttle updates
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      lastTime = time;

      setEpoch(prev => {
        if (prev >= EPOCHS) {
          setIsTraining(false);
          return prev;
        }

        const newEpoch = prev + 1;
        
        // Update Metrics (Simulated Loss Curve)
        const loss = 0.8 * Math.exp(-0.1 * newEpoch) + (Math.random() * 0.05);
        const accuracy = 1 - loss; // simplified
        
        setMetrics(curr => [...curr, { epoch: newEpoch, loss, accuracy }]);

        // Update Nodes (Simulate Learning)
        setNodes(currNodes => currNodes.map(node => {
          let targetScore = node.type === NodeType.ILLICIT ? 0.9 : 0.1;
          
          // Add some noise/confusion in early epochs
          if (newEpoch < 10) targetScore = 0.5 + (Math.random() - 0.5) * 0.5;

          // Convergence speed
          const learningRate = 0.05 + (newEpoch / EPOCHS) * 0.1;
          
          const newScore = node.riskScore + (targetScore - node.riskScore) * learningRate;
          return { ...node, riskScore: newScore };
        }));

        return newEpoch;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    if (isTraining) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isTraining]);

  // Color interpolation for nodes
  const getNodeColor = (score: number, type: NodeType) => {
    // 0 (Safe/Green) -> 1 (Risk/Red)
    // We visualize what the MODEL thinks, not the ground truth label initially
    // But to make it portfolio pretty, let's blend:
    // If score > 0.7 -> Red
    // If score < 0.3 -> Emerald
    // Middle -> Gray
    
    if (score > 0.75) return '#f43f5e'; // Rose 500
    if (score < 0.25) return '#10b981'; // Emerald 500
    return '#64748b'; // Slate 500
  };

  return (
    <Section id="demo" title="Live Model Simulation" subtitle="Visualize how the Graph Autoencoder reconstructs the network to identify anomalies.">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Controls & Metrics */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface p-6 rounded-xl border border-slate-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity size={20} className="text-primary" />
              Training Control
            </h3>
            
            <div className="flex gap-3 mb-6">
              {!isTraining && epoch !== EPOCHS && (
                 <button 
                  onClick={startTraining}
                  className="flex-1 py-3 bg-primary hover:bg-indigo-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Play size={18} /> Start Training
                </button>
              )}
              {isTraining && (
                 <button 
                  disabled
                  className="flex-1 py-3 bg-slate-700 text-slate-400 rounded-lg font-medium flex items-center justify-center gap-2 cursor-wait"
                >
                  <Activity size={18} className="animate-spin" /> Training...
                </button>
              )}
              {(epoch === EPOCHS || (!isTraining && epoch > 0)) && (
                <button 
                  onClick={initGraph}
                  className="flex-1 py-3 bg-surface border border-slate-600 hover:bg-slate-700 text-text rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <RotateCcw size={18} /> Reset
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Current Epoch</span>
                <span className="font-mono text-primary">{epoch} / {EPOCHS}</span>
              </div>
              <div className="w-full bg-background rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${(epoch / EPOCHS) * 100}%` }}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-background p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-muted mb-1">Loss</div>
                  <div className="text-xl font-mono text-accent">
                    {metrics.length > 0 ? metrics[metrics.length - 1].loss.toFixed(4) : "0.0000"}
                  </div>
                </div>
                <div className="bg-background p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-muted mb-1">Nodes Detected</div>
                  <div className="text-xl font-mono text-secondary">
                     {nodes.filter(n => n.riskScore > 0.7).length}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface p-4 rounded-xl border border-slate-700 h-[200px]">
            <h4 className="text-xs font-semibold uppercase text-muted mb-4 tracking-wider">Reconstruction Loss</h4>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="epoch" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} domain={[0, 1]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} 
                  itemStyle={{ color: '#f43f5e' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="loss" 
                  stroke="#f43f5e" 
                  strokeWidth={2} 
                  dot={false}
                  animationDuration={300}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Graph Visualization */}
        <div className="lg:col-span-2 bg-surface rounded-xl border border-slate-700 relative overflow-hidden h-[500px] lg:h-auto">
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
             <div className="flex items-center gap-2 text-xs bg-background/80 p-2 rounded backdrop-blur-sm border border-slate-700">
               <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Licit Transaction
             </div>
             <div className="flex items-center gap-2 text-xs bg-background/80 p-2 rounded backdrop-blur-sm border border-slate-700">
               <span className="w-3 h-3 rounded-full bg-rose-500"></span> Illicit Transaction
             </div>
             <div className="flex items-center gap-2 text-xs bg-background/80 p-2 rounded backdrop-blur-sm border border-slate-700">
               <span className="w-3 h-3 rounded-full bg-slate-500"></span> Unknown/Neutral
             </div>
          </div>
          
          <svg className="w-full h-full">
             {/* Draw Edges */}
             {nodes.map(node => (
               node.connections.map(targetId => {
                 const target = nodes[targetId];
                 // Calculate opacity based on risk difference (edge anomaly)
                 // If both are risky, edge is strong red?
                 // For now, static subtle lines
                 return (
                   <line 
                    key={`${node.id}-${targetId}`}
                    x1={node.x} y1={node.y}
                    x2={target.x} y2={target.y}
                    stroke="#334155"
                    strokeWidth="1"
                    opacity="0.5"
                   />
                 )
               })
             ))}
             
             {/* Draw Nodes */}
             {nodes.map(node => (
               <g key={node.id} style={{ transition: 'all 0.5s ease' }}>
                 <circle 
                  cx={node.x} 
                  cy={node.y} 
                  r={8 + node.riskScore * 4} 
                  fill={getNodeColor(node.riskScore, node.type)}
                  className="transition-all duration-500"
                  stroke={node.type === NodeType.ILLICIT && epoch === EPOCHS ? "#fff" : "transparent"}
                  strokeWidth={2}
                 />
                 {/* Pulse effect for high risk */}
                 {node.riskScore > 0.75 && isTraining && (
                   <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r={12} 
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="2"
                    className="animate-ping opacity-75"
                   />
                 )}
               </g>
             ))}
          </svg>
        </div>
      </div>
    </Section>
  );
};