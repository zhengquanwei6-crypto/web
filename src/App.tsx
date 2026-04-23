/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import GPUStatus from './components/GPUStatus';
import WorkflowGrid from './components/WorkflowGrid';
import JobQueue from './components/JobQueue';
import Gallery from './components/Gallery';
import { MOCK_WORKFLOWS, MOCK_JOBS, MOCK_STATS } from './mockData';
import { Search, Bell, Monitor, User } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-surface-950 text-[#E2E8F0] overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-border-base flex items-center justify-between px-6 bg-surface-800 shrink-0 z-40">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold tracking-tight">控制台 <span className="text-xs font-mono text-brand-primary ml-2 opacity-80">Primary_Cluster</span></h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-surface-700 border border-border-base rounded text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              192.168.1.104:8188
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-surface-700 hover:bg-surface-900 border border-border-base rounded text-xs transition-colors">配置</button>
              <button className="px-3 py-1.5 bg-brand-primary hover:brightness-110 rounded text-xs font-medium transition-colors shadow-[0_0_8px_rgba(99,102,241,0.4)]">重连节点</button>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {activeTab === 'dashboard' && (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">系统状态监控</h2>
                  <div className="flex gap-4 items-center">
                    <span className="text-xs text-slate-400 font-mono">在线节点数: 42</span>
                    <button className="text-xs text-rose-400 hover:text-rose-300 underline underline-offset-4 font-medium transition-colors">紧急停机</button>
                  </div>
                </div>
                
                <GPUStatus stats={MOCK_STATS} />

                <JobQueue jobs={MOCK_JOBS} />
              </>
            )}

            {activeTab === 'workflows' && (
              <WorkflowGrid workflows={MOCK_WORKFLOWS} />
            )}

            {activeTab === 'gallery' && (
              <Gallery />
            )}

            {activeTab === 'logs' && (
              <div className="bg-surface-800 border border-border-base rounded-lg p-6 min-h-[400px] flex flex-col">
                 <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold">推理终端 (Terminal)</h2>
                    <button className="text-[10px] font-mono text-slate-500 hover:text-slate-300 uppercase tracking-widest font-bold">清除缓冲区</button>
                 </div>
                 <div className="flex-1 bg-surface-950 rounded border border-border-base p-4 font-mono text-[11px] leading-relaxed overflow-y-auto text-emerald-500/80">
                    <p className="mb-1 text-slate-500">[{new Date().toLocaleTimeString()}] 系统正在初始化...</p>
                    <p className="mb-1 text-brand-primary font-bold">{"\u003E\u003E\u003E"} ComfyUI 服务已启动: http://0.0.0.0:8188</p>
                    <p className="mb-1">--- 正在从 D:\ComfyUI\custom_nodes 加载自定义节点</p>
                    <p className="mb-1">--- [Impact-Pack] 节点注册成功</p>
                    <p className="mb-1 opacity-50">... 已跳过 42 个节点库</p>
                    <p className="mb-1 text-brand-secondary">{"\u003E\u003E\u003E"} 显存管理机制已就绪 (High VRAM 模式)</p>
                    <p className="mb-1">[{new Date().toLocaleTimeString()}] 系统就绪。</p>
                    <p className="mb-1 animate-pulse">_</p>
                 </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="max-w-2xl space-y-6">
                <h2 className="text-xl font-bold mb-8">系统参数配置</h2>
                
                <div className="space-y-4">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-2">ComfyUI 主机地址</span>
                    <input type="text" className="w-full bg-surface-800 border border-border-base rounded py-2 px-3 text-sm focus:ring-1 ring-brand-primary/50 outline-none" defaultValue="ws://192.168.1.104:8188" />
                  </label>
                  
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-2">访问令牌 (Auth Token)</span>
                    <input type="password" title="Auth Token" className="w-full bg-surface-800 border border-border-base rounded py-2 px-3 text-sm focus:ring-1 ring-brand-primary/50 outline-none" defaultValue="••••••••••••••••" />
                  </label>

                  <div className="pt-4 flex gap-3">
                    <button className="bg-brand-primary text-white font-bold py-2 px-6 rounded text-sm shadow-[0_0_8px_rgba(99,102,241,0.4)]">保存并应用</button>
                    <button className="bg-surface-700 text-slate-300 font-bold py-2 px-6 rounded text-sm border border-border-base">测试延迟</button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Bottom Status Bar */}
      <footer className="fixed bottom-0 left-0 right-0 h-8 bg-surface-700 border-t border-border-base flex items-center px-4 justify-between text-[10px] text-slate-500 font-mono z-[60]">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span> 服务器在线</span>
          <span>延迟: 14ms</span>
        </div>
        <div className="flex gap-4">
          <span>会话耗时: 04:12:44</span>
          <span className="text-brand-primary font-bold">内存: 1.2GB/16GB</span>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}

