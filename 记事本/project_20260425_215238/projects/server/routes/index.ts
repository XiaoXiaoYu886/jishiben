import { Router } from 'express';
import { LLMClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

const router = Router();

// AI 摘要生成接口
router.post('/api/ai/summarize', async (req, res) => {
  try {
    const { content, title } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: '内容不能为空' });
    }

    // 获取纯文本内容
    const plainText = content.replace(/<[^>]*>/g, '').trim();
    
    if (plainText.length < 10) {
      return res.status(400).json({ error: '内容太短，无法生成摘要' });
    }

    // 设置 SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    // 初始化 LLM 客户端
    const config = new Config();
    const client = new LLMClient(config);

    // 构建提示词
    const noteTitle = title || '笔记';
    const prompt = `你是一个专业的笔记摘要助手。请为以下笔记生成一个简洁、有意义的摘要。

笔记标题：${noteTitle}

笔记内容：
${plainText.substring(0, 2000)}

请按照以下格式生成摘要：

📌 **摘要**
[用2-3句话概括笔记的核心内容]

🏷️ **关键词**
[列出3-5个关键词，用逗号分隔]

💡 **要点**
[列出3-5个关键要点，每点一行]

请确保：
1. 摘要简洁明了，突出重点
2. 关键词能准确反映主题
3. 要点清晰，便于快速回顾
4. 使用中文回答`;

    // 使用流式输出
    const messages = [{ role: 'user', content: prompt }];
    const stream = client.stream(messages, {
      model: 'doubao-seed-2-0-lite-260215',
      temperature: 0.7,
    });

    let fullContent = '';

    // 发送流式响应
    for await (const chunk of stream) {
      if (chunk.content) {
        const text = chunk.content.toString();
        fullContent += text;
        res.write(`data: ${JSON.stringify({ content: text })}\n\n`);
      }
    }

    // 发送完成信号
    res.write(`data: ${JSON.stringify({ done: true, fullContent })}\n\n`);
    res.end();

  } catch (error) {
    console.error('AI 摘要生成失败:', error);
    res.status(500).json({ error: 'AI 服务暂时不可用，请稍后重试' });
  }
});

// AI 润色功能
router.post('/api/ai/polish', async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: '内容不能为空' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    const config = new Config();
    const client = new LLMClient(config);

    const plainText = content.replace(/<[^>]*>/g, '').trim();
    const prompt = `你是一个专业的写作助手。请帮我润色以下文本，使其更加流畅、专业、易读。

原文：
${plainText.substring(0, 1500)}

请在保持原意的基础上：
1. 优化句式结构
2. 修正语法错误
3. 提升表达准确性
4. 使语言更加流畅自然

请直接输出润色后的文本，不需要说明修改了什么。`;

    const messages = [{ role: 'user', content: prompt }];
    const stream = client.stream(messages, {
      model: 'doubao-seed-2-0-lite-260215',
      temperature: 0.7,
    });

    let fullContent = '';

    for await (const chunk of stream) {
      if (chunk.content) {
        const text = chunk.content.toString();
        fullContent += text;
        res.write(`data: ${JSON.stringify({ content: text })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true, fullContent })}\n\n`);
    res.end();

  } catch (error) {
    console.error('AI 润色失败:', error);
    res.status(500).json({ error: 'AI 服务暂时不可用，请稍后重试' });
  }
});

export default router;
