/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Workflow, Job, SystemStats } from './types';

export const MOCK_WORKFLOWS: Workflow[] = [
  {
    id: 'txt2img',
    name: '文生图 (Standard)',
    description: '使用 SDXL 的基础文生图流程。',
    category: '内容生成',
    parameters: [
      { id: 'prompt', name: '提示词', type: 'string', default: '赛博朋克风格的未来城市' },
      { id: 'steps', name: '步数', type: 'number', default: 20, min: 1, max: 100 },
      { id: 'cfg', name: 'CFG 系数', type: 'number', default: 7.0, min: 1, max: 20 },
      { id: 'sampler', name: '采样器', type: 'select', default: 'euler', options: ['euler', 'dpmpp_2m', 'ddim'] }
    ]
  },
  {
    id: 'img2img',
    name: '图生图 (Advanced)',
    description: '基于现有图像和提示词进行变换。',
    category: '内容生成',
    parameters: [
      { id: 'prompt', name: '提示词', type: 'string', default: '添加夕阳光影' },
      { id: 'denoise', name: '重绘强度', type: 'number', default: 0.5, min: 0, max: 1 }
    ]
  },
  {
    id: 'upscale',
    name: '高清放大 (Ultimate)',
    description: '提升图像细节和分辨率。',
    category: '后续处理',
    parameters: [
      { id: 'upscale_by', name: '放大倍率', type: 'number', default: 2, min: 1, max: 4 }
    ]
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'job_001',
    workflowId: '文生图 (Standard)',
    status: 'completed',
    progress: 100,
    createdAt: new Date(Date.now() - 3600000),
    completedAt: new Date(Date.now() - 3500000),
    resultUrl: ['https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800']
  },
  {
    id: 'job_002',
    workflowId: '文生图 (Standard)',
    status: 'running',
    progress: 45,
    createdAt: new Date(Date.now() - 30000)
  },
  {
    id: 'job_003',
    workflowId: '图生图 (Advanced)',
    status: 'pending',
    progress: 0,
    createdAt: new Date(Date.now() - 10000)
  }
];

export const MOCK_STATS: SystemStats = {
  vramUsed: 12.4,
  vramTotal: 24,
  gpuLoad: 68,
  queueSize: 4,
  activeNodes: ['KSampler', 'CLIPTextEncode', 'VAEDecode']
};
