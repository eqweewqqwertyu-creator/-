import OpenAI from "openai";

// 定义 API 响应接口
export interface AIResponse {
  text: string;
  error?: string;
}

// 定义 API 客户端配置接口
export interface AIClientConfig {
  apiKey: string;
  baseURL: string;
  model: string;
  maxRetries?: number;
  timeout?: number;
}

// AI 客户端类
export class AIClient {
  private client: OpenAI;
  private model: string;
  private maxRetries: number;
  private timeout: number;

  constructor(config: AIClientConfig) {
    this.client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: config.baseURL,
      timeout: config.timeout || 30000, // 默认 30 秒超时
      maxRetries: 0, // 我们自己处理重试逻辑
    });
    this.model = config.model;
    this.maxRetries = config.maxRetries || 3;
    this.timeout = config.timeout || 30000;
  }

  // 发送聊天请求
  async chat(
    messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[]
  ): Promise<AIResponse> {
    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        if (attempt > 0) {
          console.log(`Retrying request... Attempt ${attempt + 1}/${this.maxRetries + 1}`);
          // 指数退避策略
          await new Promise((resolve) =>
            setTimeout(resolve, Math.pow(2, attempt) * 1000)
          );
        }

        const completion = await this.client.chat.completions.create({
          messages: messages,
          model: this.model,
          temperature: 0.7,
        });

        const text = completion.choices[0]?.message?.content || "";
        return { text };
      } catch (error: any) {
        lastError = error;
        console.error(`Attempt ${attempt + 1} failed:`, error.message);

        // 如果是 401 (Auth) 或 400 (Bad Request)，不需要重试
        if (error.status === 401 || error.status === 400) {
          return { error: `Authentication or Request Error: ${error.message}` };
        }
      }
    }

    return {
      error: `Failed after ${this.maxRetries + 1} attempts. Last error: ${
        lastError?.message || "Unknown error"
      }`,
    };
  }
}

// 单例模式获取客户端（仅在服务端使用）
export function getAIClient() {
  const apiKey = process.env.AI_API_KEY;
  const baseURL = process.env.AI_BASE_URL || "https://api.deepseek.com";
  const model = process.env.AI_MODEL || "deepseek-chat";

  if (!apiKey) {
    throw new Error("AI_API_KEY is not configured");
  }

  return new AIClient({
    apiKey,
    baseURL,
    model,
    maxRetries: 2,
    timeout: 15000, // 15秒超时
  });
}
