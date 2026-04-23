/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type JobStatus = 'pending' | 'running' | 'completed' | 'failed';

export interface Workflow {
  id: string;
  name: string;
  description: string;
  category: string;
  parameters: Parameter[];
}

export interface Parameter {
  id: string;
  name: string;
  type: 'string' | 'number' | 'select' | 'boolean';
  default: any;
  options?: string[];
  min?: number;
  max?: number;
}

export interface Job {
  id: string;
  workflowId: string;
  status: JobStatus;
  progress: number;
  createdAt: Date;
  completedAt?: Date;
  resultUrl?: string[];
  error?: string;
}

export interface SystemStats {
  vramUsed: number;
  vramTotal: number;
  gpuLoad: number;
  queueSize: number;
  activeNodes: string[];
}
