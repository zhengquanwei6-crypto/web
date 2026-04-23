/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Clock, CheckCircle2, AlertCircle, Loader2, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';
import { Job } from '../types';

interface JobQueueProps {
  jobs: Job[];
}

export default function JobQueue({ jobs }: JobQueueProps) {
  return (
    <section id="job-queue" className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-sans font-bold">活动任务管理 (Mission Control)</h2>
        <div className="flex items-center gap-4 text-[10px] font-mono">
          <span className="flex items-center gap-1.5 text-slate-500 uppercase tracking-widest font-bold">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_rgba(99,102,241,0.5)]" /> 1 运行中
          </span>
          <span className="flex items-center gap-1.5 text-slate-500 uppercase tracking-widest font-bold">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" /> 1 排队中
          </span>
          <button className="text-rose-400 hover:text-rose-300 underline underline-offset-4 ml-2 transition-colors">清除全部</button>
        </div>
      </div>

      <div className="high-density-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-700/50 border-b border-border-base text-[10px] uppercase tracking-wider text-slate-500 font-bold">
              <th className="px-4 py-2">任务 ID</th>
              <th className="px-4 py-2">工作流名称</th>
              <th className="px-4 py-2">生成进度</th>
              <th className="px-4 py-2 text-center">当前状态</th>
              <th className="px-4 py-2 text-right">操作</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-border-base">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-surface-700/30 transition-colors group">
                <td className="px-4 py-3 font-mono text-slate-500">#{job.id}</td>
                <td className="px-4 py-3 font-medium">{job.workflowId}</td>
                <td className="px-4 py-3 w-48">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-surface-950 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${job.progress}%` }}
                        className={`h-full ${
                          job.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 
                          job.status === 'failed' ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]' :
                          'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.4)]'
                        }`}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">{job.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`status-tag ${
                    job.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20' :
                    job.status === 'running' ? 'bg-brand-primary/10 text-brand-primary ring-brand-primary/20' :
                    job.status === 'failed' ? 'bg-rose-500/10 text-rose-400 ring-rose-500/20' :
                    'bg-slate-500/10 text-slate-400 ring-slate-500/20'
                  }`}>
                    {job.status === 'completed' ? '已完成' : job.status === 'running' ? '正在渲染' : job.status === 'failed' ? '失败' : '队列中'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                   <button title="More" className="text-slate-500 hover:text-white transition-colors">
                     <MoreVertical size={14} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
