"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        {/* WhatsApp-style illustration */}
        <div className="relative">
          <div className="w-32 h-32 mx-auto mb-6 relative">
            {/* Phone illustration */}
            <div className="w-20 h-32 bg-muted rounded-2xl mx-auto relative border-2 border-border">
              <div className="w-12 h-1 bg-border rounded-full mx-auto mt-2"></div>
              <div className="w-16 h-20 bg-secondary rounded-lg mx-auto mt-3 flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="w-8 h-8 bg-primary rounded-full absolute -bottom-2 -right-2 flex items-center justify-center">
                <span className="text-primary-foreground text-lg font-bold">
                  ?
                </span>
              </div>
            </div>
            {/* Floating dots for confusion effect */}
            <div className="absolute top-0 right-4 w-2 h-2 bg-primary rounded-full animate-bounce"></div>
            <div className="absolute top-8 left-2 w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-100"></div>
            <div className="absolute bottom-8 right-0 w-1 h-1 bg-primary/40 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>

        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-primary text-balance">
            Oops!
          </h1>
          <h2 className="text-xl font-semibold text-foreground text-balance">
            Page Not Found
          </h2>
        </div>

        {/* Body text */}
        <div className="space-y-3">
          <p className="text-muted-foreground text-balance leading-relaxed">
            It seems we've lost the chat you're looking for.
          </p>
          <p className="text-sm text-muted-foreground text-balance">
            The page might have been moved, deleted, or you entered the wrong
            URL.
          </p>
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Need help? Contact our{" "}
            <a href="/support" className="text-primary hover:underline">
              support team
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
