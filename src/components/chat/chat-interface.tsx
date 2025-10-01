'use client';

import { useState } from 'react';
import {
  contextAwareChat,
  type ContextAwareChatInput,
} from '@/ai/flows/context-aware-chat';
import {
  fileAwareChat,
  type FileAwareChatInput,
} from '@/ai/flows/file-aware-chat';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';

export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = async (messageContent: string, file?: File) => {
    if (!messageContent.trim()) return;

    const newMessages: Message[] = [
      ...messages,
      { role: 'user', content: messageContent },
    ];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const chatHistory = newMessages.slice(0, -1);
      let result;

      if (file) {
        const fileContent = await file.text();
        const input: FileAwareChatInput = {
          message: messageContent,
          fileContent: fileContent,
          chatHistory: chatHistory,
        };
        result = await fileAwareChat(input);
      } else {
        const input: ContextAwareChatInput = {
          message: messageContent,
          chatHistory: chatHistory,
        };
        result = await contextAwareChat(input);
      }

      setMessages((prevMessages) => [
        ...prevMessages,
        { role: 'assistant', content: result.response },
      ]);
    } catch (error) {
      console.error('AI chat error:', error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: 'There was a problem with the AI response. Please try again.',
      });
      // Revert to previous messages on error
      setMessages(messages);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl flex flex-col shadow-lg flex-1">
      <CardHeader className="border-b">
        <h2 className="text-lg font-semibold text-center">AI Assistant</h2>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </CardContent>
      <CardFooter className="p-4 border-t">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </CardFooter>
    </Card>
  );
}
