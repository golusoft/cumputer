import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-32">
      <div className="text-center max-w-lg">
        <p className="font-mono text-sm text-primary-300 mb-4">404</p>
        <h1 className="h-display text-5xl md:text-7xl mb-6">
          Page not <span className="gradient-text">found</span>
        </h1>
        <p className="text-muted-foreground mb-10">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back on track.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Button asChild>
            <Link href="/">
              <Home className="size-4" /> Back to home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">
              <ArrowLeft className="size-4" /> Contact us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
