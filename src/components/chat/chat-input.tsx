'use client';

import { useState, type FormEvent, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Paperclip, X } from 'lucide-react';
import { Label } from '../ui/label';

type ChatInputProps = {
  onSendMessage: (message: string, file?: File) => void;
  isLoading: boolean;
};

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | undefined>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim() && !file) return;
    onSendMessage(message, file);
    setMessage('');
    setFile(undefined);
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFile(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
      <Label htmlFor="file-upload" className="cursor-pointer">
        <Paperclip className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
      </Label>
      <input
        id="file-upload"
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        disabled={isLoading}
        accept="text/plain"
      />
      <div className="flex-1 relative">
        <Input
          type="text"
          placeholder={file ? "Describe what to do with the file..." : "Type your message..."}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={isLoading}
          className="w-full pr-24"
          autoComplete="off"
          aria-label="Chat message input"
        />
        {file && (
          <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-2 bg-muted p-1 rounded-md text-sm">
            <span className="truncate max-w-28" title={file.name}>{file.name}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={clearFile} type="button">
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <Button type="submit" size="icon" disabled={isLoading} aria-label="Send message">
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
