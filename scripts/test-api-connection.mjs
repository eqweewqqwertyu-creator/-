import OpenAI from "openai";
import fs from "fs";
import path from "path";

// 简单读取 .env.local 文件的函数
function loadEnv() {
  try {
    const envPath = path.resolve(process.cwd(), ".env.local");
    const envContent = fs.readFileSync(envPath, "utf-8");
    const envVars = {};
    envContent.split("\n").forEach((line) => {
      const parts = line.split("=");
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const value = parts.slice(1).join("=").trim();
        if (key && !key.startsWith("#")) {
          envVars[key] = value;
        }
      }
    });
    return envVars;
  } catch (error) {
    console.error("无法读取 .env.local 文件:", error.message);
    return {};
  }
}

async function testConnection() {
  const env = loadEnv();
  const apiKey = env["AI_API_KEY"];
  const baseURL = env["AI_BASE_URL"] || "https://api.deepseek.com";
  const model = env["AI_MODEL"] || "deepseek-chat";

  console.log("正在测试 DeepSeek API 连接...");
  console.log(`Base URL: ${baseURL}`);
  console.log(`Model: ${model}`);
  console.log(`API Key: ${apiKey ? apiKey.substring(0, 5) + "..." : "未找到"}`);

  if (!apiKey) {
    console.error("错误: 未找到 API Key，请检查 .env.local 文件。");
    return;
  }

  const client = new OpenAI({
    apiKey: apiKey,
    baseURL: baseURL,
  });

  try {
    const response = await client.chat.completions.create({
      messages: [{ role: "user", content: "Hello" }],
      model: model,
    });

    console.log("连接成功！");
    console.log("API 响应:", response.choices[0].message.content);
  } catch (error) {
    console.error("连接失败！");
    console.error("错误详情:", error);
    if (error.status === 401) {
      console.error("提示: API Key 无效或过期，请检查密钥是否正确。");
    } else if (error.status === 402) {
      console.error("提示: 余额不足，请检查账户余额。");
    } else {
      console.error("提示: 请检查网络连接或 API 服务状态。");
    }
  }
}

testConnection();
