# ComfyRemote 后端集成指南 (Backend Integration Guide)

本指南旨在帮助开发者将 ComfyRemote 前端 UI 与实际的后端服务（如 NestJS 服务或直接对接 ComfyUI API）进行连接。

## 1. 核心 API 结构 (Core API Structure)

前端目前使用 Mock 数据。要实现真实对接，建议按照以下 REST/WebSocket 协议进行开发：

### A. 系统状态 (System Status)
- **Endpoint**: `GET /api/system/status`
- **返回数据结构**:
  ```json
  {
    "vramUsed": 12.4,
    "vramTotal": 24.0,
    "gpuLoad": 45,
    "gpuTemp": 64,
    "queueSize": 3
  }
  ```

### B. 工作流管理 (Workflow Management)
- **获取列表**: `GET /api/workflows`
- **获取配置**: `GET /api/workflows/:id`
- **执行任务**: `POST /api/workflows/:id/run`
  - **Payload**: 用户在 UI 中填写的参数 JSON
  - **返回**: `jobId`

### C. 任务队列 (Job Queue)
- **实时更新**: 建议使用 WebSocket (`Socket.io`)。
- **事件**:
  - `job_added`: 新任务加入队列
  - `job_progress`: 任务进度更新 (0-100)
  - `job_completed`: 任务完成，包含 `resultUrl`
  - `job_failed`: 任务失败，包含错误消息

## 2. 前端服务对接建议 (Frontend Service Layer)

建议在 `src/services/` 目录下创建服务类。例如 `src/services/comfyService.ts`:

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

export const getWorkflows = () => api.get('/workflows').then(res => res.data);
export const runWorkflow = (id: string, params: any) => api.post(`/workflows/${id}/run`, params);
```

## 3. ComfyUI 直连模式 (Direct Connection)

如果您希望前端直接通过 WebSocket 与 ComfyUI (8188 端口) 通信：

1. **Prompt 提交**: 构造 ComfyUI API 格式的 JSON，发送至 `/prompt`。
2. **WebSocket 监听**: 监听 ComfyUI 的消息输出（`executing`, `progress`, `executed`）。
3. **图像获取**: 通过 `/view?filename=...` 获取生成的图像。

## 4. 环境变量配置 (Environment Variables)

在 `.env` 文件中定义后端地址：
```env
VITE_API_BASE_URL=http://your-backend-ip:3000
VITE_COMFY_WS_URL=ws://your-comfyui-ip:8188/ws
```

## 5. 对接步骤 (Next Steps for AI)

如果要让 AI 自动完成对接，请提供以下信息：
1. **后端 Swagger 或 API 定义**。
2. **ComfyUI 的部署环境**（是否在同一内网）。
3. **身份验证方式**（API Key 或 JWT）。

---
*由 ComfyRemote 自动生成*
