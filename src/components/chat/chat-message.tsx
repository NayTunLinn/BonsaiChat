'use client';

import { cn } from '@/lib/utils';
import type { Message } from './chat-interface';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const MarkdownContent = ({ content }: { content: string }) => {
  // NOTE: In a production app, use a dedicated library like react-markdown with rehype-sanitize for security.
  const codeBlockRegex = /```([\s\S]*?)```/g;
  const parts = content.split(codeBlockRegex);

  return (
    <div className="text-sm">
      {parts.map((part, index) => {
        if (index % 2 === 1) {
          // This is a code block
          return (
            <pre
              key={index}
              className="bg-muted text-muted-foreground rounded-md p-3 my-2 text-sm overflow-x-auto"
            >
              <code>{part.trim()}</code>
            </pre>
          );
        }

        // This is regular text, process inline markdown
        let text = part;
        text = text.replace(
          /\*\*(.*?)\*\*/g,
          '<strong class="font-semibold">$1</strong>'
        ); // Bold
        text = text.replace(/\*(.*?)\*/g, '<em>$1</em>'); // Italic
        text = text.replace(
          /`(.*?)`/g,
          '<code class="bg-muted text-muted-foreground font-mono rounded-sm px-1 py-0.5">$1</code>'
        ); // Inline code

        return (
          <div
            key={index}
            dangerouslySetInnerHTML={{ __html: text.replace(/\n/g, '<br />') }}
          />
        );
      })}
    </div>
  );
};


export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  const avatarData = PlaceHolderImages.find(
    (p) => p.id === (isUser ? 'user-avatar' : 'ai-avatar')
  );

  return (
    <div
      className={cn(
        'flex items-end gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && (
        <Avatar className="h-8 w-8">
          {avatarData && (
            <AvatarImage
              src={avatarData.imageUrl}
              alt="AI Avatar"
              data-ai-hint={avatarData.imageHint}
            />
          )}
          <AvatarFallback>AI</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-lg p-3 break-words',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-card border'
        )}
      >
        <MarkdownContent content={message.content} />
      </div>
      {isUser && (
        <Avatar className="h-8 w-8">
          {avatarData && (
            <AvatarImage
              src={avatarData.imageUrl}
              alt="User Avatar"
              data-ai-hint={avatarData.imageHint}
            />
          )}
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
