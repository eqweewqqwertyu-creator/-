import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AIClient } from '../lib/ai-client';

// 模拟 OpenAI 库
const mockCreate = vi.fn();
vi.mock('openai', () => {
  return {
    default: class OpenAI {
      chat = {
        completions: {
          create: mockCreate
        }
      }
    }
  }
});

describe('AIClient', () => {
  let client: AIClient;
  const config = {
    apiKey: 'test-key',
    baseURL: 'https://test-api.com',
    model: 'test-model',
    maxRetries: 1,
    timeout: 1000
  };

  beforeEach(() => {
    vi.clearAllMocks();
    client = new AIClient(config);
  });

  it('should return text when API call is successful', async () => {
    mockCreate.mockResolvedValueOnce({
      choices: [{ message: { content: 'Hello AI' } }]
    });

    const response = await client.chat([{ role: 'user', content: 'Hi' }]);
    expect(response.text).toBe('Hello AI');
    expect(response.error).toBeUndefined();
    expect(mockCreate).toHaveBeenCalledTimes(1);
  });

  it('should retry when API call fails with retryable error', async () => {
    // 第一次调用失败
    mockCreate.mockRejectedValueOnce(new Error('Network Error'));
    // 第二次调用成功
    mockCreate.mockResolvedValueOnce({
      choices: [{ message: { content: 'Retry Success' } }]
    });

    const response = await client.chat([{ role: 'user', content: 'Hi' }]);
    expect(response.text).toBe('Retry Success');
    expect(mockCreate).toHaveBeenCalledTimes(2);
  });

  it('should not retry on 401 Unauthorized', async () => {
    const error: any = new Error('Unauthorized');
    error.status = 401;
    mockCreate.mockRejectedValueOnce(error);

    const response = await client.chat([{ role: 'user', content: 'Hi' }]);
    expect(response.error).toContain('Authentication or Request Error');
    expect(mockCreate).toHaveBeenCalledTimes(1);
  });

  it('should return error when all retries fail', async () => {
    mockCreate.mockRejectedValue(new Error('Always Fail'));

    const response = await client.chat([{ role: 'user', content: 'Hi' }]);
    expect(response.error).toContain('Failed after');
    expect(mockCreate).toHaveBeenCalledTimes(2); // Initial + 1 Retry
  });
});
