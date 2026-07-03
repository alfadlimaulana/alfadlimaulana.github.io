"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { Message, streamChat } from "@/lib/chat.api";
import ReactMarkdown from "react-markdown";
import { useImmer } from "use-immer";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  const [messages, updateMessages] = useImmer<Message[]>([
    {
      role: "assistant",
      content: "Hi! Ask me anything about Alfadli.",
    },
  ]);

  const [isStreaming, setIsStreaming] = useState(false);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim() || isStreaming) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    const nextMessages = [...messages, userMessage];

    updateMessages((draft) => {
      draft.push(userMessage);

      draft.push({
        role: "assistant",
        content: "",
      });
    });

    setInput("");
    setIsStreaming(true);

    try {
      await streamChat(nextMessages, (chunk) => {
        updateMessages((draft) => {
          draft[draft.length - 1].content += chunk;
        });
      });
    } catch {
      updateMessages((draft) => {
        draft[draft.length - 1].content =
          "Sorry, I'm having trouble understanding you. Please try again.";
      });
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="border border-brand-yellow fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-xl transition hover:scale-105"
      >
        {open ? <X size={24} /> : <Bot size={24} />}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[550px] w-[380px] flex-col overflow-hidden rounded-2xl border-brand-yellow border bg-brand-blue shadow-2xl">
          {/* Header */}
          <div className="border-brand-yellow border-b px-4 py-3">
            <h2 className="font-semibold">Alfadli's Assistant</h2>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`whitespace-pre-wrap max-w-[80%] rounded-2xl px-4 py-2 text-sm text-white ${
                    message.role === "user" ? "bg-black" : "bg-brand-grey"
                  }`}
                >
                  {message.role === "assistant" &&
                  message.content === "" &&
                  isStreaming ? (
                    "..."
                  ) : (
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => (
                          <p className="mb-2 last:mb-0">{children}</p>
                        ),

                        ul: ({ children }) => (
                          <ul className="mb-2 ml-5 list-disc">{children}</ul>
                        ),

                        ol: ({ children }) => (
                          <ol className="mb-2 ml-5 list-decimal">{children}</ol>
                        ),

                        li: ({ children }) => (
                          <li className="mb-1">{children}</li>
                        ),

                        h1: ({ children }) => (
                          <h1 className="mb-2 text-xl font-bold">{children}</h1>
                        ),

                        h2: ({ children }) => (
                          <h2 className="mb-2 text-lg font-semibold">
                            {children}
                          </h2>
                        ),

                        h3: ({ children }) => (
                          <h3 className="mb-2 text-base font-semibold">
                            {children}
                          </h3>
                        ),

                        strong: ({ children }) => (
                          <strong className="font-semibold">{children}</strong>
                        ),

                        em: ({ children }) => (
                          <em className="italic">{children}</em>
                        ),

                        a: ({ href, children }) => (
                          <a
                            href={href}
                            className="text-blue-400 underline"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {children}
                          </a>
                        ),

                        code: ({ children }) => (
                          <code className="rounded bg-black/30 px-1 py-0.5 font-mono text-sm">
                            {children}
                          </code>
                        ),

                        pre: ({ children }) => (
                          <pre className="my-2 overflow-x-auto rounded-lg bg-black/30 p-3">
                            {children}
                          </pre>
                        ),

                        blockquote: ({ children }) => (
                          <blockquote className="my-2 border-l-4 border-gray-500 pl-4 italic">
                            {children}
                          </blockquote>
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-brand-yellow border-t p-3">
            <div className="flex gap-2">
              <input
                className="text-black flex-1 rounded-lg border-brand-yellow border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black"
                placeholder="Ask me something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
              />

              <button
                onClick={sendMessage}
                className="rounded-lg bg-black px-4 text-white transition hover:bg-neutral-800"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
