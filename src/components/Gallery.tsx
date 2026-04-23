/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download, ExternalLink, Heart, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

const IMAGES = [
  { id: 1, url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800', title: 'Cyberpunk Metropolis' },
  { id: 2, url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800', title: 'Abstract Void' },
  { id: 3, url: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&q=80&w=800', title: 'Neon Nights' },
  { id: 4, url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800', title: 'Geometric Flow' },
];

export default function Gallery() {
  return (
    <section id="gallery-v" className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-sans font-bold">生成产物历史</h2>
          <p className="text-[10px] text-slate-500 font-mono">本地存储路径: /output/comfyremote/*</p>
        </div>
        <div className="flex bg-surface-800 rounded border border-border-base p-0.5">
          <button className="px-3 py-1 rounded text-[10px] font-bold bg-surface-700 text-white shadow-sm">网格视图</button>
          <button className="px-3 py-1 rounded text-[10px] font-bold text-slate-400 hover:text-slate-200">列表视图</button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {IMAGES.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative aspect-square rounded border border-border-base overflow-hidden hover:ring-1 ring-brand-primary/50 transition-all cursor-pointer"
          >
            <img 
              src={img.url} 
              alt={img.title}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-950/95 via-surface-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white font-bold text-[10px] mb-2 truncate uppercase tracking-wider">{img.title}</p>
                <div className="flex gap-1.5">
                  <button className="p-1.5 rounded bg-surface-700 hover:bg-surface-600 text-white transition-colors">
                    <Download size={12} />
                  </button>
                  <button className="p-1.5 rounded bg-surface-700 hover:bg-surface-600 text-white transition-colors">
                    <Heart size={12} />
                  </button>
                  <button className="ml-auto p-1.5 rounded bg-brand-primary text-white shadow-[0_0_8px_rgba(99,102,241,0.4)]">
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
