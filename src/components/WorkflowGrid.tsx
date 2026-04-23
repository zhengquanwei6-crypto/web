/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Settings2, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { Workflow } from '../types';

interface WorkflowGridProps {
  workflows: Workflow[];
}

export default function WorkflowGrid({ workflows }: WorkflowGridProps) {
  return (
    <section id="workflow-grid">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-bold">常用工作流</h2>
        <button className="text-[10px] font-mono font-bold bg-brand-primary text-white px-3 py-1 rounded transition-colors hover:bg-brand-primary/80">
          导入 JSON
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workflows.map((workflow, index) => (
          <motion.div
            key={workflow.id}
            id={`workflow-${workflow.id}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="high-density-card p-4 group hover:border-brand-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className={`status-tag ${
                workflow.category === '内容生成' ? 'bg-indigo-500/10 text-indigo-400 ring-indigo-500/20' : 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20'
              }`}>
                {workflow.category}
              </div>
              <button className="text-slate-500 hover:text-slate-300">
                <Info size={14} />
              </button>
            </div>
            
            <h3 className="text-sm font-bold mb-1">{workflow.name}</h3>
            <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">{workflow.description}</p>
            
            <div className="flex gap-2">
              <button className="flex-1 bg-surface-700 hover:bg-surface-900 border border-border-base text-white py-1.5 rounded text-xs font-bold transition-all flex items-center justify-center gap-2">
                <Play size={14} fill="currentColor" />
                立即执行
              </button>
              <button className="px-3 flex items-center justify-center rounded bg-brand-primary text-white hover:brightness-110 active:scale-95 transition-all shadow-[0_0_8px_rgba(99,102,241,0.4)]">
                <Settings2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
