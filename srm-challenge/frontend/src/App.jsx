import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Network, 
  GitCommit, 
  GitPullRequestDraft, 
  AlertTriangle, 
  CopyX, 
  Crown, 
  RefreshCw,
  Cpu,
  UserCircle2,
  Mail,
  Fingerprint,
  ChevronRight
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const TreeView = ({ treeData, isRoot = true }) => {
  if (!treeData || Object.keys(treeData).length === 0) {
    return null;
  }

  return (
    <ul className={`space-y-4 ${isRoot ? '' : 'pl-8 tree-container'}`}>
      {Object.entries(treeData).map(([node, children]) => {
        const hasChildren = Object.keys(children).length > 0;
        return (
          <li key={node} className={isRoot ? '' : 'tree-node-wrapper'}>
            <div className="flex items-start gap-4">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="relative z-10 w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-white/20"
              >
                {node}
              </motion.div>
              
              <div className="flex-1 mt-1">
                {hasChildren ? (
                  <div className="bg-white/[0.02] rounded-2xl p-4 border border-white/[0.05] shadow-inner ml-2">
                    <TreeView treeData={children} isRoot={false} />
                  </div>
                ) : (
                  <div className="h-10 flex items-center ml-2 text-slate-400 text-sm italic opacity-50">
                    <GitCommit size={16} className="mr-2" /> Leaf Node
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

function App() {
  const [inputData, setInputData] = useState('["A->B", "A->C", "B->D", "C->E", "E->F", "X->Y", "Y->Z", "Z->X", "P->Q", "Q->R", "G->H", "G->H", "G->I", "hello", "1->2", "A->"]');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResponse(null);
    setLoading(true);

    let parsedData = [];
    try {
      const parsed = JSON.parse(inputData);
      if (Array.isArray(parsed)) {
        parsedData = parsed;
      } else if (parsed && Array.isArray(parsed.data)) {
        parsedData = parsed.data;
      } else {
        throw new Error("Invalid JSON format. Please provide a JSON array.");
      }
    } catch (err) {
      parsedData = inputData.split(/[\n,]+/).map(s => s.trim()).filter(s => s.length > 0);
    }

    try {
      const res = await fetch('https://bajaj-srm-challenge-rose.vercel.app/bfhl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: parsedData }),
      });

      if (!res.ok) throw new Error(`Server returned status ${res.status}`);
      const data = await res.json();
      
      // Artificial delay for smooth animation
      setTimeout(() => setResponse(data), 600);
      
    } catch (err) {
      setError("Failed to fetch from API. Ensure backend is running.");
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 overflow-hidden relative">
      
      {/* Abstract Background Elements */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-4 pt-10"
        >
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 mb-4 border border-indigo-500/20">
            <Cpu size={32} />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-purple-300 tracking-tighter drop-shadow-2xl">
            Nexus Graph Processor
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium tracking-wide max-w-2xl mx-auto">
            Advanced hierarchical analysis and cycle detection engine.
          </p>
        </motion.header>

        {/* Input Section */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass rounded-[2rem] p-2 md:p-3 max-w-4xl mx-auto border-t border-white/20"
        >
          <div className="bg-[#0f172a]/80 rounded-[1.5rem] p-6 md:p-10 shadow-inner">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-indigo-200 tracking-wider uppercase flex items-center gap-2">
                    <Network size={16} /> Dataset Input
                  </label>
                  <span className="text-xs text-slate-500 bg-slate-800/50 px-2 py-1 rounded-md">JSON or Raw Text</span>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20 group-focus-within:opacity-50 transition duration-500"></div>
                  <textarea
                    value={inputData}
                    onChange={(e) => setInputData(e.target.value)}
                    rows="4"
                    className="relative w-full bg-[#020617] border border-slate-700/50 rounded-2xl p-5 text-slate-200 focus:ring-0 focus:border-indigo-500 outline-none transition-all resize-none font-mono text-sm shadow-2xl leading-relaxed"
                    placeholder='["A->B", "A->C"]'
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-8 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:ring-4 focus:ring-indigo-500/30 transition-all shadow-[0_0_40px_rgba(99,102,241,0.3)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] flex justify-center items-center gap-3 text-lg group overflow-hidden relative"
              >
                <div className="absolute inset-0 w-full h-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                {loading ? (
                  <RefreshCw className="animate-spin" size={24} />
                ) : (
                  <>
                    <Cpu size={24} className="group-hover:scale-110 transition-transform" />
                    <span className="relative z-10">Initialize Processing</span>
                  </>
                )}
              </button>
            </form>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400"
                >
                  <AlertTriangle size={20} />
                  <span className="font-medium">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Results Section */}
        <AnimatePresence>
          {response && !loading && (
            <motion.section 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="space-y-10"
            >
              {/* Identity Pill */}
              <motion.div variants={itemVariants} className="flex justify-center">
                <div className="glass-card rounded-full px-6 py-3 flex flex-wrap items-center justify-center gap-6 md:gap-10 border-t border-white/20 text-sm font-medium">
                  <div className="flex items-center gap-2"><UserCircle2 size={16} className="text-indigo-400"/> <span className="text-slate-300">{response.user_id}</span></div>
                  <div className="w-px h-4 bg-slate-700 hidden md:block"></div>
                  <div className="flex items-center gap-2"><Mail size={16} className="text-indigo-400"/> <span className="text-slate-300">{response.email_id}</span></div>
                  <div className="w-px h-4 bg-slate-700 hidden md:block"></div>
                  <div className="flex items-center gap-2"><Fingerprint size={16} className="text-indigo-400"/> <span className="text-slate-300">{response.college_roll_number}</span></div>
                </div>
              </motion.div>

              {/* Summary Cards */}
              <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Total Trees Validated', value: response.summary.total_trees, icon: <GitPullRequestDraft size={32}/>, color: 'text-emerald-400', bg: 'bg-emerald-400/10', shadow: 'shadow-emerald-500/20' },
                  { label: 'Cyclic Groups Detected', value: response.summary.total_cycles, icon: <RefreshCw size={32}/>, color: 'text-amber-400', bg: 'bg-amber-400/10', shadow: 'shadow-amber-500/20' },
                  { label: 'Primary Root Node', value: response.summary.largest_tree_root || 'N/A', icon: <Crown size={32}/>, color: 'text-purple-400', bg: 'bg-purple-400/10', shadow: 'shadow-purple-500/20' }
                ].map((stat, i) => (
                  <motion.div key={i} variants={itemVariants} className="glass-card rounded-[2rem] p-8 relative overflow-hidden group">
                    <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full blur-[40px] opacity-30 ${stat.bg} group-hover:opacity-60 transition-opacity duration-500`}></div>
                    <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                      <div className={`p-4 rounded-2xl inline-flex w-fit ${stat.bg} ${stat.color} shadow-lg ${stat.shadow}`}>
                        {stat.icon}
                      </div>
                      <div>
                        <p className={`text-5xl font-black ${stat.color} mb-2`}>{stat.value}</p>
                        <p className="text-slate-400 font-semibold tracking-wide uppercase text-sm">{stat.label}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Data Anomalies */}
              <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 border-l-4 border-l-red-500">
                  <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-3">
                    <div className="p-2 bg-red-500/20 rounded-lg text-red-400"><AlertTriangle size={20} /></div>
                    Invalid Entries <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">{response.invalid_entries.length}</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {response.invalid_entries.length === 0 ? <span className="text-slate-500 italic">Dataset is perfectly clean.</span> : 
                      response.invalid_entries.map((val, i) => (
                        <span key={i} className="px-4 py-2 bg-[#020617] border border-red-500/20 text-red-300 rounded-xl font-mono text-sm shadow-inner flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> {val}
                        </span>
                      ))
                    }
                  </div>
                </motion.div>
                
                <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 border-l-4 border-l-orange-500">
                  <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-3">
                    <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400"><CopyX size={20} /></div>
                    Duplicate Edges <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">{response.duplicate_edges.length}</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {response.duplicate_edges.length === 0 ? <span className="text-slate-500 italic">No duplicates detected.</span> : 
                      response.duplicate_edges.map((val, i) => (
                        <span key={i} className="px-4 py-2 bg-[#020617] border border-orange-500/20 text-orange-300 rounded-xl font-mono text-sm shadow-inner flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> {val}
                        </span>
                      ))
                    }
                  </div>
                </motion.div>
              </motion.div>

              {/* Hierarchies Visualizer */}
              <motion.div variants={itemVariants} className="glass-card rounded-[2.5rem] p-2 md:p-3">
                <div className="bg-[#0f172a]/90 rounded-[2rem] p-8 md:p-12 shadow-inner">
                  <div className="flex items-center justify-between border-b border-white/10 pb-8 mb-8">
                    <div>
                      <h2 className="text-3xl font-bold text-white flex items-center gap-4">
                        <Network className="text-indigo-400" size={32} /> Computed Graphs
                      </h2>
                      <p className="text-slate-400 mt-2 font-medium">Visual representation of topological relationships.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {response.hierarchies.map((hierarchy, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 + 0.5 }}
                        className="bg-white/[0.03] border border-white/5 rounded-3xl p-8 hover:bg-white/[0.05] transition-colors relative overflow-hidden group"
                      >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        
                        <div className="flex justify-between items-start mb-8">
                          <div className="flex items-center gap-4">
                            <div className="bg-[#020617] border border-indigo-500/30 p-3 rounded-2xl shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                              <Network className="text-indigo-400" size={24} />
                            </div>
                            <div>
                              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Root Node</p>
                              <h4 className="text-2xl font-black text-white">{hierarchy.root}</h4>
                            </div>
                          </div>
                          
                          {hierarchy.has_cycle ? (
                            <span className="px-4 py-2 bg-red-500/10 text-red-400 text-sm font-bold rounded-xl border border-red-500/20 flex items-center gap-2 shadow-inner">
                              <RefreshCw size={16} className="animate-spin-slow" /> Cyclic Loop
                            </span>
                          ) : (
                            <span className="px-4 py-2 bg-indigo-500/10 text-indigo-300 text-sm font-bold rounded-xl border border-indigo-500/20 flex items-center gap-2 shadow-inner">
                              Depth Level <span className="bg-indigo-500 text-white rounded-md px-2 py-0.5">{hierarchy.depth}</span>
                            </span>
                          )}
                        </div>
                        
                        <div className="bg-[#020617]/50 rounded-2xl p-6 border border-white/5 overflow-x-auto custom-scrollbar">
                          {hierarchy.has_cycle ? (
                            <div className="flex flex-col items-center justify-center py-10 text-slate-500 space-y-4">
                              <RefreshCw size={48} className="text-red-500/40" />
                              <p className="font-medium text-lg">Topology contains infinite loops.</p>
                            </div>
                          ) : (
                            <TreeView treeData={{ [hierarchy.root]: hierarchy.tree[hierarchy.root] }} />
                          )}
                        </div>
                      </motion.div>
                    ))}
                    
                    {response.hierarchies.length === 0 && (
                      <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500 space-y-4 bg-white/[0.02] rounded-3xl border border-white/5 border-dashed">
                        <GitCommit size={48} className="text-slate-600" />
                        <p className="font-medium text-xl">No valid hierarchies detected.</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
