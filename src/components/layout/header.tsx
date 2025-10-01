import { BonsaiLogo } from '@/components/icons/bonsai-logo';

export function Header() {
  return (
    <header className="py-4 border-b">
      <div className="container mx-auto flex items-center justify-center gap-2">
        <BonsaiLogo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
          BonsaiChat
        </h1>
      </div>
    </header>
  );
}
