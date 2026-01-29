import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="hidden font-headline text-xl font-bold sm:inline-block">
              TutorConnect
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Find a Tutor
            </Link>
            <Link
              href="/ai-matcher"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              AI Matcher
            </Link>
          </nav>
        </div>
        {/* TODO: Add mobile navigation */}
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search can go here if needed in header */}
          </div>
          <nav className="flex items-center">
            <Button variant="ghost">Login</Button>
            <Button variant="accent">Sign Up</Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
