'use client';

import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Message } from './chat-interface';
import { ChatMessage } from './chat-message';

type ChatMessagesProps = {
  messages: Message[];
  isLoading: boolean;
};

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const aiAvatar = PlaceHolderImages.find((p) => p.id === 'ai-avatar');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <ScrollArea className="h-full w-full">
      <div className="p-4 space-y-4">
        {messages.map((message, index) => (
          <ChatMessage key={index} message={message} />
        ))}
        {isLoading && (
          <div className="flex items-end space-x-2 animate-in fade-in duration-300">
            <Avatar className="h-8 w-8">
              {aiAvatar && (
                <AvatarImage
                  src={aiAvatar.imageUrl}
                  alt="AI Avatar"
                  data-ai-hint={aiAvatar.imageHint}
                />
              )}
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div className="flex items-center space-x-1 p-3 rounded-lg bg-muted">
              <span className="sr-only">AI is typing...</span>
              <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  );
}
