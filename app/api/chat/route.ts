import { NextResponse } from "next/server";
import { getSystemPrompt } from "@/lib/persona";
import { getAIClient, AIClient } from "@/lib/ai-client";

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();
    
    // 获取 AI 客户端实例
    let client: AIClient;
    try {
      client = getAIClient();
    } catch (e: any) {
      return NextResponse.json(
        { error: e.message || "API key not configured" },
        { status: 500 }
      );
    }

    // 转换 history 格式以适配 OpenAI 接口
    const formattedHistory = history.map((msg: any) => ({
      role: msg.role === "model" ? "assistant" : "user",
      content: Array.isArray(msg.parts) ? msg.parts[0].text : msg.parts,
    }));

    // 获取“人设”系统提示词
    const systemPrompt = getSystemPrompt();

    // 添加系统提示词和当前消息
    const messages: any[] = [
      { role: "system", content: systemPrompt },
      ...formattedHistory,
      { role: "user", content: message }
    ];

    // 调用封装好的 AI 客户端
    const response = await client.chat(messages);

    if (response.error) {
      console.error("AI Client Error:", response.error);
      return NextResponse.json(
        { error: "Failed to get response from AI service" },
        { status: 502 }
      );
    }

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
