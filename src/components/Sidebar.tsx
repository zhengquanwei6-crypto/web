/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LayoutDashboard, Zap, Image, Settings, Database, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const items = [
    { id: 'dashboard', icon: LayoutDashboard, label: '控制台' },
    { id: 'workflows', icon: Zap, label: '工作流' },
    { id: 'gallery', icon: Image, label: '画廊' },
    { id: 'nodes', icon: Database, label: '节点管理' },
    { id: 'logs', icon: Activity, label: '实时日志' },
    { id: 'settings', icon: Settings, label: '系统设置' },
  ];

  return (
    <aside id="sidebar" className="w-64 h-full border-r border-border-base bg-surface-900 p-4 flex flex-col gap-6 shrink-0 z-50">
      <div className="flex items-center gap-3 px-2 mb-2">
        <div className="w-8 h-8 rounded bg-brand-primary flex items-center justify-center font-bold text-white shrink-0">
          CR
        </div>
        <div>
          <h1 className="font-sans font-bold text-base leading-tight">ComfyRemote</h1>
          <p className="text-[10px] text-brand-primary font-mono opacity-80 uppercase tracking-widest">v2.4.0-稳定版</p>
        </div>
      </div>

      <section className="mt-4">
        <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 px-2">远程算力实例</h3>
        <div className="space-y-1">
          <div className="flex items-center justify-between p-2 rounded bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
            <span className="text-sm">主力_GPU_集群</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-brand-primary text-white rounded">在线</span>
          </div>
          <div className="flex items-center justify-between p-2 rounded hover:bg-surface-700 text-slate-400 cursor-pointer transition-colors px-2">
            <span className="text-sm">备用_MacBook</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-surface-800 rounded">空闲</span>
          </div>
        </div>
      </section>

      <nav className="space-y-1">
        <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 px-2">功能导航</h3>
        {items.map((item) => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded transition-all relative group text-sm ${
              activeTab === item.id 
                ? 'text-white bg-surface-700 border border-border-base' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-surface-700/50'
            }`}
          >
            <item.icon size={16} className={activeTab === item.id ? 'text-brand-primary' : ''} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto border-t border-border-base pt-4 px-2">
        <div className="flex justify-between items-center text-[10px] mb-2 text-slate-400 uppercase tracking-widest font-bold">
          <span>磁盘空间</span>
          <span>78%</span>
        </div>
        <div className="h-1 w-full bg-surface-950 rounded-full overflow-hidden">
          <div className="h-full bg-amber-500 w-[78%]"></div>
        </div>
      </div>
    </aside>
  );
}
