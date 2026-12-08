"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16 text-center text-[#161616]">
      <div className="w-full max-w-md space-y-6 rounded-[2rem] border border-[#e8e4df] bg-card/70 p-8 shadow-xl shadow-primary/5 backdrop-blur-xl sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-destructive/10 text-destructive ring-1 ring-destructive/20">
          <AlertCircle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#161616]">
            Something went wrong
          </h2>
          <p className="text-sm leading-relaxed text-[#6b6b6b]">
            {error.message || "An unexpected error occurred while loading this page."}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <Button
            onClick={() => reset()}
            className="w-full rounded-full bg-[#161616] text-white hover:bg-[#333] sm:w-auto"
          >
            <RefreshCw className="mr-2 h-4 w-4" /> Try Again
          </Button>
          <Link href="/" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full rounded-full border-[#d9d4ce] bg-background/60 sm:w-auto">
              <Home className="mr-2 h-4 w-4" /> Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
