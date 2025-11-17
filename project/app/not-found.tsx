import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plane } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[hsl(var(--background))] to-[hsl(var(--sand))] p-4">
      <div className="text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center mb-6">
          <Plane className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-[hsl(var(--royal-blue))] mb-2">404</h1>
        <h2 className="text-xl font-semibold text-[hsl(var(--royal-blue))] mb-4">
          Page Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          The page you are looking for does not exist.
        </p>
        <Link href="/">
          <Button className="bg-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))]/90">
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
