"use client";

import React, { useState, useEffect, useMemo } from 'react';
import ReactFlow, {
  Background,
  Position,
  MarkerType,
  Handle,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Play } from 'lucide-react';

const TerminalNode = ({ data }: any) => {
  const isError = data.isError;
  const isSuccess = data.isSuccess;
  
  let borderColor = "border-slate-600";
  let textColor = "text-slate-300";
  let shadow = "shadow-none";

  if (isError) {
    borderColor = "border-amber-500";
    textColor = "text-amber-500";
    shadow = "shadow-[0_0_15px_rgba(245,158,11,0.4)]";
  } else if (isSuccess) {
    borderColor = "border-emerald-500";
    textColor = "text-emerald-500";
    shadow = "shadow-[0_0_15px_rgba(16,185,129,0.4)]";
  }

  return (
    <div className={`px-4 py-3 border ${borderColor} ${textColor} ${shadow} bg-slate-950/90 backdrop-blur-md font-mono text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap min-w-[140px] text-center`}>
      <Handle type="target" position={Position.Left} className="!bg-slate-700 !w-1.5 !h-1.5 !rounded-none !border-none !-left-1" />
      <div>{data.label}</div>
      <Handle type="source" position={Position.Right} className="!bg-slate-700 !w-1.5 !h-1.5 !rounded-none !border-none !-right-1" />
    </div>
  );
};

const nodeTypes = {
  terminal: TerminalNode,
};

const Dags = [
  // 0: Real Estate
  {
    nodes: [
      { id: '0-1', type: 'terminal', position: { x: 0, y: 100 }, data: { label: 'Trigger [Webhook]' } },
      { id: '0-2', type: 'terminal', position: { x: 220, y: 100 }, data: { label: 'Ingest [Doc Engine]' } },
      { id: '0-3', type: 'terminal', position: { x: 440, y: 100 }, data: { label: 'Reasoning [Claude 3.5]' } },
      { id: '0-4a', type: 'terminal', position: { x: 680, y: 40 }, data: { label: 'Fetch Zoning' } },
      { id: '0-4b', type: 'terminal', position: { x: 680, y: 160 }, data: { label: 'Fetch SLAs' } },
      { id: '0-5', type: 'terminal', position: { x: 880, y: 100 }, data: { label: 'Validation' } },
      { id: '0-6a', type: 'terminal', position: { x: 1080, y: 40 }, data: { label: 'Flag Violation', isError: true } },
      { id: '0-6b', type: 'terminal', position: { x: 1080, y: 160 }, data: { label: 'Approve', isSuccess: true } },
    ],
    edges: [
      { id: 'e0-1', source: '0-1', target: '0-2', data: { step: 1 } },
      { id: 'e0-2', source: '0-2', target: '0-3', data: { step: 2 } },
      { id: 'e0-3a', source: '0-3', target: '0-4a', data: { step: 3 } },
      { id: 'e0-3b', source: '0-3', target: '0-4b', data: { step: 3 } },
      { id: 'e0-4a', source: '0-4a', target: '0-5', data: { step: 4 } },
      { id: 'e0-4b', source: '0-4b', target: '0-5', data: { step: 4 } },
      { id: 'e0-5a', source: '0-5', target: '0-6a', data: { step: 5, isErrorPath: true } },
      { id: 'e0-5b', source: '0-5', target: '0-6b', data: { step: 5, isSuccessPath: true } },
    ]
  },
  // 1: Manufacturing
  {
    nodes: [
      { id: '1-1', type: 'terminal', position: { x: 0, y: 100 }, data: { label: 'Trigger [Sensor Stream]' } },
      { id: '1-2', type: 'terminal', position: { x: 260, y: 100 }, data: { label: 'Inference [Fireworks Edge]' } },
      { id: '1-3', type: 'terminal', position: { x: 540, y: 100 }, data: { label: 'Evaluation' } },
      { id: '1-4', type: 'terminal', position: { x: 740, y: 100 }, data: { label: 'Orchestration [Bypass Cloud]' } },
      { id: '1-5a', type: 'terminal', position: { x: 1040, y: 40 }, data: { label: 'Recalibrate Tooling', isSuccess: true } },
      { id: '1-5b', type: 'terminal', position: { x: 1040, y: 160 }, data: { label: 'Execute Smart Contract', isSuccess: true } },
    ],
    edges: [
      { id: 'e1-1', source: '1-1', target: '1-2', data: { step: 1 } },
      { id: 'e1-2', source: '1-2', target: '1-3', data: { step: 2 } },
      { id: 'e1-3', source: '1-3', target: '1-4', data: { step: 3 } },
      { id: 'e1-4a', source: '1-4', target: '1-5a', data: { step: 4, isSuccessPath: true } },
      { id: 'e1-4b', source: '1-4', target: '1-5b', data: { step: 4, isSuccessPath: true } },
    ]
  },
  // 2: Energy
  {
    nodes: [
      { id: '2-1', type: 'terminal', position: { x: 0, y: 100 }, data: { label: 'Trigger [Weather Data]' } },
      { id: '2-2', type: 'terminal', position: { x: 240, y: 100 }, data: { label: 'Data Aggregation' } },
      { id: '2-3', type: 'terminal', position: { x: 460, y: 100 }, data: { label: 'Agentic Swarm [Antigravity]' } },
      { id: '2-4', type: 'terminal', position: { x: 740, y: 100 }, data: { label: 'Thermodynamic Calc' } },
      { id: '2-5a', type: 'terminal', position: { x: 980, y: 40 }, data: { label: 'Store Excess', isSuccess: true } },
      { id: '2-5b', type: 'terminal', position: { x: 980, y: 160 }, data: { label: 'Deploy Power', isSuccess: true } },
    ],
    edges: [
      { id: 'e2-1', source: '2-1', target: '2-2', data: { step: 1 } },
      { id: 'e2-2', source: '2-2', target: '2-3', data: { step: 2 } },
      { id: 'e2-3', source: '2-3', target: '2-4', data: { step: 3 } },
      { id: 'e2-4a', source: '2-4', target: '2-5a', data: { step: 4, isSuccessPath: true } },
      { id: 'e2-4b', source: '2-4', target: '2-5b', data: { step: 4, isSuccessPath: true } },
    ]
  }
];

export default function WorkflowDAG({ activeIndex = 0 }: { activeIndex?: number }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const dag = useMemo(() => Dags[activeIndex] || Dags[0], [activeIndex]);

  useEffect(() => {
    setCurrentStep(0);
    setIsRunning(false);
  }, [activeIndex]);

  const runSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(1);

    let step = 1;
    const maxSteps = 6; 
    const interval = setInterval(() => {
      step++;
      setCurrentStep(step);
      if (step > maxSteps) {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 800);
  };

  const edges = useMemo(() => {
    return dag.edges.map((e) => {
      const step = e.data?.step || 0;
      const isErrorPath = e.data?.isErrorPath;
      const isSuccessPath = e.data?.isSuccessPath;

      const isActive = step <= currentStep && currentStep > 0;
      
      let color = '#334155'; // Slate 700 default
      if (isActive) {
        if (isErrorPath) color = '#f59e0b'; // Amber
        else if (isSuccessPath) color = '#10b981'; // Emerald
        else color = '#38bdf8'; // Sky blue for intermediate steps
      }

      return {
        ...e,
        type: 'smoothstep',
        animated: isActive && currentStep === step, // Only visually animate the leading edge
        style: {
          stroke: color,
          strokeWidth: isActive ? 2 : 1.5,
          transition: 'stroke 0.4s ease',
          filter: isActive ? `drop-shadow(0 0 5px ${color}80)` : 'none',
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: color,
        },
      };
    });
  }, [dag, currentStep]);

  return (
    <div className="w-full h-[380px] relative rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden mt-6 mb-4">
      <ReactFlow
        nodes={dag.nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        proOptions={{ hideAttribution: true }}
        minZoom={0.5}
        maxZoom={1.5}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background color="#1e293b" gap={24} size={1.5} />
      </ReactFlow>
      
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={runSimulation}
          disabled={isRunning}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-slate-200 text-xs font-mono rounded-md border border-slate-700 transition-colors shadow-lg"
        >
          <Play className="w-3.5 h-3.5 text-emerald-400" />
          {isRunning ? 'SIMULATING...' : 'RUN SIMULATION'}
        </button>
      </div>
    </div>
  );
}
