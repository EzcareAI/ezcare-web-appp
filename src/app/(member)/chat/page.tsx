"use client";

import { useEffect, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { type UIMessage } from "ai";
import PageHero from "@/components/PageHero";
import PremiumGate from "@/components/PremiumGate";

export default function ChatPage() {
  return (
    <div className="space-y-5 pb-6 h-[calc(100vh-140px)] flex flex-col">
      <PageHero
        eyebrow="AI Assistant"
        title="Chat with EZBuddy"
        description="Get personalized guidance and support for your healing journey."
      />

      <PremiumGate blur blurAmount={4}>
        <ChatInterface />
      </PremiumGate>
    </div>
  );
}

function ChatInterface() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { messages, input, handleInputChange, handleSubmit, isLoading, append } = (useChat as any)({
    api: "/api/chat",
    onError: (error: Error) => {
      console.error("Chat error:", error);
      alert("Unable to connect to EZBuddy. Please check your connection.");
    },
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSuggestion = (text: string) => {
    append({ role: "user", content: text });
  };

  const emptyState = messages.length === 0;

  return (
    <div className="flex-1 flex flex-col rounded-2xl border border-slate-200 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur overflow-hidden">
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {emptyState ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm">
              🤖
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Hi, I'm EZBuddy!
            </h3>
            <p className="max-w-xs mx-auto mb-6">
              I'm here to support your daily habits, answer wellness questions, and cheer you on.
            </p>
            <div className="grid gap-2 w-full max-w-sm">
              <SuggestionButton
                label="How is my healing score today?"
                onClick={() => handleSuggestion("How is my healing score today?")}
              />
              <SuggestionButton
                label="Give me a quick meditation tip"
                onClick={() => handleSuggestion("Give me a quick meditation tip")}
              />
              <SuggestionButton
                label="I'm feeling stressed, help!"
                onClick={() => handleSuggestion("I'm feeling stressed, help!")}
              />
            </div>
          </div>
        ) : (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          messages.map((m: any) => (
            <div
              key={m.id}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user"
                  ? "bg-slate-900 text-white rounded-br-none"
                  : "bg-slate-100 text-slate-800 rounded-bl-none"
                  }`}
              >
                {m.content}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1 items-center h-10">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-100 bg-white">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            className="flex-1 h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-slate-400 focus:bg-white transition-all shadow-inner"
            value={input}
            onChange={handleInputChange}
            placeholder="Type a message..."
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="h-12 w-12 flex items-center justify-center rounded-xl bg-slate-900 text-white shadow-md hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}

function SuggestionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-left px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-all bg-white shadow-sm"
    >
      {label}
    </button>
  );
}