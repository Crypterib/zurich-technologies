import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Server, Shield, Layers, ArrowRight, Database, Code, Globe, Zap, Cpu, CheckCircle } from 'lucide-react';

interface ArchitectureNode {
  id: string;
  name: string;
  role: string;
  details: string;
  status: 'ACTIVE' | 'SCALED' | 'HARDENED';
}

export default function ArchitectureSandbox() {
  const [activePreset, setActivePreset] = useState<'app' | 'devops' | 'ai'>('app');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('gateway');
  
  // Interactive options
  const [enableWaf, setEnableWaf] = useState(true);
  const [dbReplication, setDbReplication] = useState(true);
  const [enableCaching, setEnableCaching] = useState(true);

  // Architecture presets data
  const appNodes: ArchitectureNode[] = [
    { 
      id: 'ingress', 
      name: 'Cloudflare Edge / Ingress', 
      role: 'Global Routing', 
      details: 'Custom Cloudflare rules, SSL inspection, geo-routing queries, and regional CDN cache mapping.',
      status: enableWaf ? 'HARDENED' : 'ACTIVE' 
    },
    { 
      id: 'gateway', 
      name: 'Custom Nginx API Gateway', 
      role: 'Authentication & Proxy', 
      details: 'Strict token checking, rate limit rules (max 60 queries/sec per Client IP), and dynamic path proxying.', 
      status: 'ACTIVE' 
    },
    { 
      id: 'microservices', 
      name: 'Dockerized Go Microservices', 
      role: 'Core Business Logic', 
      details: 'Auto-scaled stateless Go/Python containers delivering low-latency processing speeds.', 
      status: 'SCALED' 
    },
    { 
      id: 'cache', 
      name: 'Redis Cache Layer', 
      role: 'In-Memory Cache', 
      details: 'Reduces database query count by 78% by storing transient token states and product lists with custom expiry values.', 
      status: enableCaching ? 'ACTIVE' : 'HARDENED'
    },
    { 
      id: 'database', 
      name: 'Replicated PostgreSQL DB', 
      role: 'Primary Persistent Storage', 
      details: 'Postgres instances configured with isolated disk speeds, automatic write-ahead locks, and encrypted tables.', 
      status: dbReplication ? 'HARDENED' : 'ACTIVE' 
    }
  ];

  const devopsNodes: ArchitectureNode[] = [
    { 
      id: 'commit', 
      name: 'GitHub Commit Hook', 
      role: 'Unified Codebase Sync', 
      details: 'Immediate trigger event with automatic linting, typescript checking, and code audits.', 
      status: 'ACTIVE' 
    },
    { 
      id: 'build', 
      name: 'CI/CD Build Runner', 
      role: 'Docker Image Compilation', 
      details: 'Compiles project, executes unit testing suites, bundles static resources, and pushes image to secure Registry.', 
      status: 'SCALED' 
    },
    { 
      id: 'k8s', 
      name: 'Kubernetes Orchestrator', 
      role: 'Blue/Green Pod Deployment', 
      details: 'Manages multi-node deployments. If new build succeeds telemetry checks, redirects 100% traffic smoothly with 0ms downtime.', 
      status: 'HARDENED' 
    }
  ];

  const aiNodes: ArchitectureNode[] = [
    { 
      id: 'intake', 
      name: 'Citizen / App Data Stream', 
      role: 'Dynamic Ingestion', 
      details: 'Client requests are securely accepted and translated into normalized JSON tabular structures.', 
      status: 'ACTIVE' 
    },
    { 
      id: 'gemini', 
      name: 'Gemini Pro SDK Core', 
      role: 'Intelligent Automation', 
      details: 'Server-side Gemini SDK analyses request sentiments, automatically categorizes tickets, and drafts accurate responses in seconds.', 
      status: 'SCALED' 
    },
    { 
      id: 'vector', 
      name: 'Vector Database Storage', 
      role: 'Embeddings Indexing', 
      details: 'Saves semantic representation of all requests to feed real-time knowledge bases and support staff searching.', 
      status: 'HARDENED' 
    }
  ];

  const getActiveNodes = () => {
    if (activePreset === 'devops') return devopsNodes;
    if (activePreset === 'ai') return aiNodes;
    return appNodes;
  };

  const selectedNode = getActiveNodes().find(n => n.id === selectedNodeId) || getActiveNodes()[0];

  return (
    <section id="architecture" className="py-24 bg-slate-50 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase">
            <Zap className="w-4 h-4 text-blue-600 animate-pulse" />
            <span>Interactive Engineering Playground</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Custom Reference Architectures
          </h2>
          <p className="text-slate-500 font-sans leading-relaxed text-sm sm:text-base">
            Interactive topology visualizer. Select a blueprint paradigm below and tap the structural nodes to inspect Zurich Technologies' standard engineering configurations.
          </p>
        </div>

        {/* Blueprint Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {[
            { id: 'app', label: 'Enterprise Microservices Web App', icon: <Layers className="w-4 h-4" /> },
            { id: 'devops', label: 'Zero-Downtime CI/CD DevOps', icon: <CheckCircle className="w-4 h-4" /> },
            { id: 'ai', label: 'AI Process Integration Pipeline', icon: <Cpu className="w-4 h-4" /> }
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => {
                setActivePreset(preset.id as any);
                // Reset selected node to first in preset
                const firstId = preset.id === 'devops' ? 'commit' : preset.id === 'ai' ? 'intake' : 'gateway';
                setSelectedNodeId(firstId);
              }}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-xs font-bold tracking-wide font-mono transition-all border cursor-pointer ${
                activePreset === preset.id
                  ? 'bg-slate-900 border-slate-950 text-white shadow-lg'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-850'
              }`}
            >
              {preset.icon}
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Topology & Diagnostics Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
          
          {/* Visual Topology Panel - Left (7 Columns) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-sm">
            {/* Soft grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

            {/* Custom Configuration Parameters Box (only for enterprise app) */}
            {activePreset === 'app' && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 grid grid-cols-3 gap-3 mb-8 relative z-10 text-xs shadow-inner">
                <button
                  onClick={() => setEnableWaf(!enableWaf)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer flex flex-col items-start ${
                    enableWaf ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-350'
                  }`}
                >
                  <span className="text-[9px] font-mono text-slate-450 text-slate-400 font-bold block mb-0.5">WAF Protection</span>
                  <span className="font-bold leading-none">{enableWaf ? '✓ Hardened active' : 'Disabled'}</span>
                </button>
                <button
                  onClick={() => setEnableCaching(!enableCaching)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer flex flex-col items-start ${
                    enableCaching ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-350'
                  }`}
                >
                  <span className="text-[9px] font-mono text-slate-450 text-slate-400 font-bold block mb-0.5">Cache Strategy</span>
                  <span className="font-bold leading-none">{enableCaching ? '✓ Enabled (Redis)' : 'Pass-through'}</span>
                </button>
                <button
                  onClick={() => setDbReplication(!dbReplication)}
                  className={`p-2.5 rounded-lg border transition-all cursor-pointer flex flex-col items-start ${
                    dbReplication ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-350'
                  }`}
                >
                  <span className="text-[9px] font-mono text-slate-450 text-slate-400 font-bold block mb-0.5">Database replication</span>
                  <span className="font-bold leading-none">{dbReplication ? '✓ Master-Replica' : 'Single Instance'}</span>
                </button>
              </div>
            )}

            {/* Flow Nodes Column */}
            <div className="space-y-4 md:space-y-6 flex flex-col items-center relative z-10 py-4 max-w-md mx-auto w-full">
              {getActiveNodes().map((node, index) => (
                <div key={node.id} className="w-full flex flex-col items-center">
                  
                  {/* Actual Button Card Node */}
                  <button
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full p-4.5 rounded-2xl border relative transition-all cursor-pointer text-left flex justify-between items-center group shadow-sm ${
                      selectedNodeId === node.id
                        ? 'bg-slate-50 border-blue-500 text-slate-900 ring-1 ring-blue-500'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center border font-mono text-xs font-bold leading-none ${
                        selectedNodeId === node.id 
                          ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-inner' 
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-850 text-slate-800 group-hover:text-slate-900 leading-tight">
                          {node.name}
                        </span>
                        <span className="text-[10px] text-slate-405 text-slate-400 font-mono tracking-wide leading-tight mt-0.5">
                          {node.role}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                        node.status === 'HARDENED'
                          ? 'border-emerald-500/20 bg-emerald-50 text-emerald-600'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                      }`}>
                        {node.status}
                      </span>
                    </div>

                  </button>

                  {/* Flow Connection Arrow line */}
                  {index < getActiveNodes().length - 1 && (
                    <div className="h-6.5 w-0.5 bg-gradient-to-b from-blue-500 to-slate-200 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-blue-600/70 animate-ping" />
                    </div>
                  )}

                </div>
              ))}
            </div>

            {/* Microservices stats footnote */}
            <div className="text-[10px] text-slate-400 font-mono text-left pt-6 border-t border-slate-100 mt-4 leading-none">
              TELEMETRY: System state online • Abuja Municipal routing verified • Compliance code ISO-27001 validated.
            </div>

          </div>

          {/* Technical Diagnostics Side Panel - Right (5 Columns) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between items-start text-left shadow-sm">
            <div className="space-y-5 w-full">
              
              <div className="flex items-center space-x-2 pb-4 border-b border-slate-100 w-full">
                <Shield className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 leading-none">
                  Technical Diagnostics
                </span>
              </div>

              {/* Node Metadata */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-blue-600 uppercase font-mono tracking-widest block font-bold">Selected Node</span>
                  <h4 className="text-lg font-bold text-slate-930 text-slate-900 leading-tight">{selectedNode.name}</h4>
                  <div className="inline-flex items-center space-x-1.5 text-xs text-slate-500 font-mono pt-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Role: {selectedNode.role}</span>
                  </div>
                </div>

                <div className="h-px bg-slate-100" />

                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 uppercase font-mono tracking-widest block font-bold">Engineering Implementation</span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {selectedNode.details}
                  </p>
                </div>
              </div>

              {/* Code Snippet Highlight */}
              <div className="bg-slate-900 border border-slate-950 rounded-xl p-3.5 space-y-2 w-full font-mono text-[10px] text-slate-300 shadow-inner">
                <div className="flex justify-between text-[9px] text-slate-500 border-b border-slate-800 pb-1.5 mb-1.5">
                  <span>DEPLOYMENT CONFIG SPEC</span>
                  <span>YAML VERIFICATION</span>
                </div>
                <div>apiVersion: apps/v1</div>
                <div>kind: Deployment</div>
                <div>metadata:</div>
                <div className="pl-3">name: {selectedNode.id}-service</div>
                <div className="pl-3">namespace: zurichtech-prod</div>
                <div>spec:</div>
                <div className="pl-3">replicas: {selectedNode.status === 'SCALED' ? '3' : '2'}</div>
                <div className="pl-3">securityContext:</div>
                <div className="pl-6">runAsNonRoot: true</div>
                <div className="pl-6">readOnlyRootFilesystem: true</div>
              </div>

            </div>

            <div className="pt-6 w-full font-sans">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-left">
                <p className="text-slate-500 leading-relaxed">
                  <strong className="text-slate-800 font-bold block mb-1">Why our architectures earn trust:</strong> We configure physical/container network layers matching elite security postures. No shortcuts, no default presets.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
