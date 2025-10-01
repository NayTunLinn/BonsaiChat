'use server';

/**
 * @fileOverview Implements a context-aware chat flow that remembers previous messages in the conversation.
 *
 * - `contextAwareChat`: An async function that takes a user message and the chat history as input and returns an AI response.
 * - `ContextAwareChatInput`: The input type for the `contextAwareChat` function, including the user message and chat history.
 * - `ContextAwareChatOutput`: The output type for the `contextAwareChat` function, representing the AI's response.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextAwareChatInputSchema = z.object({
  message: z.string().describe('The user message.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']).describe('The role of the message sender.'),
    content: z.string().describe('The content of the message.'),
  })).optional().describe('The chat history.'),
});

export type ContextAwareChatInput = z.infer<typeof ContextAwareChatInputSchema>;

const ContextAwareChatOutputSchema = z.object({
  response: z.string().describe('The AI response.'),
});

export type ContextAwareChatOutput = z.infer<typeof ContextAwareChatOutputSchema>;

export async function contextAwareChat(input: ContextAwareChatInput): Promise<ContextAwareChatOutput> {
  return contextAwareChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextAwareChatPrompt',
  input: {
    schema: ContextAwareChatInputSchema,
  },
  output: {
    schema: ContextAwareChatOutputSchema,
  },
  prompt: `You are a helpful AI assistant. Respond to the user message considering the chat history to maintain context and provide relevant information.\n\n{% if chatHistory %}\nChat History:\n{% each chatHistory as message %}\n{{message.role}}: {{message.content}}\n{% endeach %}\n{% endif %}\n\nUser Message: {{message}}\n\nResponse: `,
});

const contextAwareChatFlow = ai.defineFlow(
  {
    name: 'contextAwareChatFlow',
    inputSchema: ContextAwareChatInputSchema,
    outputSchema: ContextAwareChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
