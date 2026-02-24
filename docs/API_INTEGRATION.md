# AI API 接入与使用文档

本文档详细说明了如何在本项目中接入和使用 AI 对话功能（基于 OpenAI 接口兼容的 DeepSeek/Moonshot 等服务）。

## 1. 接入概述

本项目通过标准的 OpenAI SDK 接入 AI 服务，支持所有兼容 OpenAI 接口规范的大模型服务商（如 DeepSeek、Moonshot AI、通义千问等）。

- **协议**: HTTP/HTTPS
- **请求方式**: POST
- **数据格式**: JSON
- **认证方式**: Bearer Token (API Key)

## 2. 接口详情

### 2.1 目标 API (以 DeepSeek 为例)

- **Base URL**: `https://api.deepseek.com` (可配置)
- **Endpoint**: `/chat/completions`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Authorization**: `Bearer <YOUR_API_KEY>`

### 2.2 请求参数

```json
{
  "model": "deepseek-chat",
  "messages": [
    {"role": "system", "content": "你是一个助手..."},
    {"role": "user", "content": "你好"}
  ],
  "temperature": 0.7,
  "max_tokens": 2000
}
```

### 2.3 响应结构

```json
{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "你好！有什么我可以帮你的吗？"
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 9,
    "completion_tokens": 12,
    "total_tokens": 21
  }
}
```

## 3. 本地实现逻辑

我们封装了 `AIClient` 类 (`lib/ai-client.ts`) 来处理与 AI 服务的交互。

### 3.1 核心功能
1.  **统一配置**: 通过环境变量管理 API Key、Base URL 和 Model。
2.  **自动重试**: 内置指数退避策略，请求失败会自动重试（默认 3 次）。
3.  **超时控制**: 默认 30 秒超时，防止请求长时间挂起。
4.  **错误处理**:
    - `401 Unauthorized`: 认证失败，不重试，直接报错。
    - `400 Bad Request`: 请求格式错误，不重试，直接报错。
    - `5xx Server Error` / Network Error: 自动重试。

### 3.2 调用示例

```typescript
import { getAIClient } from "@/lib/ai-client";

const client = getAIClient();
const response = await client.chat([
  { role: "user", content: "Hello" }
]);

if (response.error) {
  console.error(response.error);
} else {
  console.log(response.text);
}
```

## 4. 配置指南

在项目根目录下创建 `.env.local` 文件，填入以下配置：

### DeepSeek 配置 (推荐)
```env
AI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
AI_BASE_URL=https://api.deepseek.com
AI_MODEL=deepseek-chat
```

### Moonshot (Kimi) 配置
```env
AI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
AI_BASE_URL=https://api.moonshot.cn/v1
AI_MODEL=moonshot-v1-8k
```

## 5. 测试

本项目使用 Vitest 进行单元测试。

### 运行测试
```bash
npx vitest run
```

### 测试覆盖范围
- **成功调用**: 验证 API 返回正确文本。
- **失败重试**: 验证网络错误时的重试机制。
- **认证错误**: 验证 401 错误是否被正确捕获且不触发重试。
- **超时/彻底失败**: 验证重试次数耗尽后的错误返回。

## 6. 常见问题排查

1.  **API Key 无效**: 检查 `.env.local` 中的 `AI_API_KEY` 是否正确，且没有多余空格。
2.  **连接超时**: 检查网络连接，或者尝试增加 `AIClient` 中的 `timeout` 设置。
3.  **模型不存在**: 确认 `AI_MODEL` 配置的模型名称是否被服务商支持。
