'use server';

/**
 * @fileOverview Implements a file-aware chat flow that answers questions based on a provided text file.
 *
 * - `fileAwareChat`: An async function that takes a user message, chat history, and file content.
 * - `FileAwareChatInput`: The input type for the `fileAwareChat` function.
 * - `FileAwareChatOutput`: The output type for the `fileAwareChat` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FileAwareChatInputSchema = z.object({
  message: z.string().describe('The user message.'),
  fileContent: z.string().describe('The content of the provided text file.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']).describe('The role of the message sender.'),
    content: z.string().describe('The content of the message.'),
  })).optional().describe('The chat history.'),
});

export type FileAwareChatInput = z.infer<typeof FileAwareChatInputSchema>;

const FileAwareChatOutputSchema = z.object({
  response: z.string().describe('The AI response.'),
});

export type FileAwareChatOutput = z.infer<typeof FileAwareChatOutputSchema>;

export async function fileAwareChat(input: FileAwareChatInput): Promise<FileAwareChatOutput> {
  return fileAwareChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fileAwareChatPrompt',
  input: {
    schema: FileAwareChatInputSchema,
  },
  output: {
    schema: FileAwareChatOutputSchema,
  },
  prompt: `You are a helpful AI assistant. Your task is to answer the user's question based on the provided document. If the answer is not found in the document, say so. Do not use outside knowledge.

Document:
---
{{fileContent}}
---

{% if chatHistory %}
Chat History:
{% each chatHistory as message %}
{{message.role}}: {{message.content}}
{% endeach %}
{% endif %}

User Message: {{message}}

Response: `,
});

const fileAwareChatFlow = ai.defineFlow(
  {
    name: 'fileAwareChatFlow',
    inputSchema: FileAwareChatInputSchema,
    outputSchema: FileAwareChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
