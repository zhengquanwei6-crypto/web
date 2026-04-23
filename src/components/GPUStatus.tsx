/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, Thermometer, Database, Wind } from 'lucide-react';
import { motion } from 'motion/react';
import { SystemStats } from '../types';

interface GPUStatusProps {
  stats: SystemStats;
}

export default function GPUStatus({ stats }: GPUStatusProps) {
  const vramPercent = (stats.vramUsed / stats.vramTotal) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* VRAM Usage */}
      <div id="stat-vram" className="high-density-card p-4 group">
        <div className="flex justify-between items-end mb-1">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">显存占用 (VRAM)</span>
          <span className="text-lg font-mono font-bold text-brand-primary">{stats.vramUsed.toFixed(1)} GB</span>
        </div>
        <div className="text-[10px] text-slate-500 mb-2 font-mono">总容量: {stats.vramTotal} GB</div>
        <div className="h-1.5 w-full bg-surface-950 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${vramPercent}%` }}
            className={`h-full ${vramPercent > 80 ? 'bg-red-500 focus-ring-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]' : 'bg-brand-primary shadow-[0_0_8px_rgba(99,102,241,0.4)]'}`}
          />
        </div>
      </div>

      {/* GPU Load */}
      <div id="stat-load" className="high-density-card p-4 group">
        <div className="flex justify-between items-end mb-1">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">核心利用率</span>
          <span className="text-lg font-mono font-bold text-indigo-400">{stats.gpuLoad}%</span>
        </div>
        <div className="text-[10px] text-slate-500 mb-2 font-mono">RTX 4090 • 正在处理</div>
        <div className="h-1.5 w-full bg-surface-950 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${stats.gpuLoad}%` }}
            className="h-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.4)]"
          />
        </div>
      </div>

      {/* Temperature */}
      <div id="stat-temp" className="high-density-card p-4 group">
        <div className="flex justify-between items-end mb-1">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">推理温度</span>
          <span className="text-lg font-mono font-bold text-rose-400">64°C</span>
        </div>
        <div className="text-[10px] text-slate-500 mb-2 font-mono">风扇转速: 42%</div>
        <div className="h-1.5 w-full bg-surface-950 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '64%' }}
            className="h-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]"
          />
        </div>
      </div>

      {/* Queue Status */}
      <div id="stat-queue" className="high-density-card p-4 group">
        <div className="flex justify-between items-end mb-1">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">全局队列情况</span>
          <span className="text-lg font-mono font-bold text-amber-500">{stats.queueSize} 个任务</span>
        </div>
        <div className="text-[10px] text-slate-500 mb-2 font-mono">预计等待: ~2m</div>
        <div className="h-1.5 w-full bg-surface-950 rounded-full overflow-hidden">
           <motion.div
            initial={{ width: 0 }}
            animate={{ width: '45%' }}
            className="h-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
          />
        </div>
      </div>
    </div>
  );
}
