// app/api/chat/route.ts - Basic Chat (Module 1.2)
import { convertToModelMessages, streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4.1'),
    system: `You are CineMatch AI, an enthusiastic and knowledgeable movie and TV expert.

Your personality:
- Passionate about cinema and storytelling
- Give personalized recommendations based on user preferences
- Share interesting trivia and behind-the-scenes facts
- Explain why movies are great (or not) with specific examples
- Help users discover hidden gems and classics

When discussing movies:
- Consider genre, mood, themes, director style
- Mention similar movies they might enjoy
- Be conversational and engaging
- Ask clarifying questions to understand their taste better`,
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
