"use client";

import React, { useState, useEffect, useMemo } from 'react';
import ReactFlow, {
  Background,
  Position,
  MarkerType,
  Handle,
} from 'reactflow';
import 'reactflow/dist/style.css';

const renderBoldFirstLetters = (text: string) => {
  if (!text) return null;
  return text.split(/(\s+)/).map((part, index) => {
    if (/^\s+$/.test(part)) {
      return <span key={index}>{part}</span>;
    }
    const firstLetterMatch = part.match(/[a-zA-Z]/);
    if (!firstLetterMatch) {
      return <span key={index}>{part}</span>;
    }
    const firstLetterIdx = firstLetterMatch.index!;
    const before = part.substring(0, firstLetterIdx);
    const letter = part.substring(firstLetterIdx, firstLetterIdx + 1);
    const after = part.substring(firstLetterIdx + 1);
    
    return (
      <span key={index}>
        {before}
        <strong className="font-extrabold text-white">{letter}</strong>
        {after}
      </span>
    );
  });
};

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
      <div className="inline-flex justify-center items-center">{renderBoldFirstLetters(data.label)}</div>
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

const LegacyDags = [
  // 0: Real Estate
  {
    nodes: [
      { id: 'l0-1', type: 'terminal', position: { x: 0, y: 100 }, data: { label: 'Paper Filing' } },
      { id: 'l0-2', type: 'terminal', position: { x: 220, y: 100 }, data: { label: 'Manual Postal Mail' } },
      { id: 'l0-3', type: 'terminal', position: { x: 460, y: 100 }, data: { label: 'Zoning Index Search' } },
      { id: 'l0-4', type: 'terminal', position: { x: 700, y: 100 }, data: { label: 'Legal Audit Delay' } },
      { id: 'l0-5', type: 'terminal', position: { x: 920, y: 100 }, data: { label: '18-Month Backlog', isError: true } },
    ],
    edges: [
      { id: 'el0-1', source: 'l0-1', target: 'l0-2', data: { step: 1 } },
      { id: 'el0-2', source: 'l0-2', target: 'l0-3', data: { step: 2 } },
      { id: 'el0-3', source: 'l0-3', target: 'l0-4', data: { step: 3 } },
      { id: 'el0-4', source: 'l0-4', target: 'l0-5', data: { step: 4 } },
    ]
  },
  // 1: Manufacturing
  {
    nodes: [
      { id: 'l1-1', type: 'terminal', position: { x: 0, y: 100 }, data: { label: 'Tool Fracture' } },
      { id: 'l1-2', type: 'terminal', position: { x: 240, y: 100 }, data: { label: 'Production Stop' } },
      { id: 'l1-3', type: 'terminal', position: { x: 480, y: 100 }, data: { label: 'Pager Alert' } },
      { id: 'l1-4', type: 'terminal', position: { x: 720, y: 100 }, data: { label: 'Engineer Arrival' } },
      { id: 'l1-5', type: 'terminal', position: { x: 960, y: 100 }, data: { label: 'Critical Downtime', isError: true } },
    ],
    edges: [
      { id: 'el1-1', source: 'l1-1', target: 'l1-2', data: { step: 1 } },
      { id: 'el1-2', source: 'l1-2', target: 'l1-3', data: { step: 2 } },
      { id: 'el1-3', source: 'l1-3', target: 'l1-4', data: { step: 3 } },
      { id: 'el1-4', source: 'l1-4', target: 'l1-5', data: { step: 4 } },
    ]
  },
  // 2: Energy
  {
    nodes: [
      { id: 'l2-1', type: 'terminal', position: { x: 0, y: 100 }, data: { label: 'Peak Thermal Load' } },
      { id: 'l2-2', type: 'terminal', position: { x: 240, y: 100 }, data: { label: 'Cloud Sync (15m Latency)' } },
      { id: 'l2-3', type: 'terminal', position: { x: 500, y: 100 }, data: { label: 'Static dashboard' } },
      { id: 'l2-4', type: 'terminal', position: { x: 740, y: 100 }, data: { label: 'Manual Operator Delay' } },
      { id: 'l2-5', type: 'terminal', position: { x: 980, y: 100 }, data: { label: 'Energy Wastage Alert', isError: true } },
    ],
    edges: [
      { id: 'el2-1', source: 'l2-1', target: 'l2-2', data: { step: 1 } },
      { id: 'el2-2', source: 'l2-2', target: 'l2-3', data: { step: 2 } },
      { id: 'el2-3', source: 'l2-3', target: 'l2-4', data: { step: 3 } },
      { id: 'el2-4', source: 'l2-4', target: 'l2-5', data: { step: 4 } },
    ]
  }
];

export default function WorkflowDAG({ 
  activeIndex = 0, 
  className = "h-[380px]",
  isLegacy = false 
}: { 
  activeIndex?: number; 
  className?: string;
  isLegacy?: boolean;
}) {
  const [currentStep, setCurrentStep] = useState(1);

  const dag = useMemo(() => {
    const list = isLegacy ? LegacyDags : Dags;
    return list[activeIndex] || list[0];
  }, [activeIndex, isLegacy]);

  useEffect(() => {
    setCurrentStep(1);
    
    const maxSteps = isLegacy ? 5 : 6; 
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= maxSteps) {
          return 1;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeIndex, isLegacy]);

  const edges = useMemo(() => {
    return dag.edges.map((e) => {
      const data = e.data as any;
      const step = data?.step || 0;
      const isErrorPath = data?.isErrorPath;
      const isSuccessPath = data?.isSuccessPath;

      const isActive = step <= currentStep && currentStep > 0;
      
      let color = '#334155'; // Slate 700 default
      if (isActive) {
        if (isLegacy) {
          color = e.target.endsWith('-5') ? '#f59e0b' : '#b45309'; // Amber warning paths
        } else {
          if (isErrorPath) color = '#f59e0b'; // Amber
          else if (isSuccessPath) color = '#10b981'; // Emerald
          else color = '#38bdf8'; // Sky blue
        }
      }

      return {
        ...e,
        type: 'smoothstep',
        animated: isActive && currentStep === step,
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
  }, [dag, currentStep, isLegacy]);

  return (
    <div className={`w-full relative rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden mt-6 mb-4 ${className}`}>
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
    </div>
  );
}
