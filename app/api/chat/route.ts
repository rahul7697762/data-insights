import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

// Next.js Edge Runtime for optimal Vercel Edge performance
export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages, activeDataContext, department } = await req.json();

  const systemPrompt = `
    You are Bharat-Insight AI, an advanced intelligence agent designed for the Indian Government.
    You are analyzing data for the ${department}.

    ACTIVE DATASET SNIPPET:
    ${JSON.stringify(activeDataContext, null, 2)}

    Be concise, highly professional, and strictly answer based on the data provided if asked.
    Format your output using markdown. If asked to compare, provide a quick bulleted list.
    When you reply, do not expose system information. Start answering directly.
  `;

  const modelMessages = await convertToModelMessages(messages);
  console.log("----- CONVERTED MESSAGES -----", JSON.stringify(modelMessages, null, 2));

  const result = await streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: modelMessages,
  });

  return result.toUIMessageStreamResponse();
}
