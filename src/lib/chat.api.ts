import api from "./api";

interface ChatResponse {
  message: string;
}

export type Message = {
  role: "user" | "assistant";
  content: string;
};

export async function chat(conversation: Message[]): Promise<ChatResponse> {
  const response = await api.post("/chat", {
    conversation,
  });

  return response.data;
}

export async function streamChat(
  messages: Message[],
  onChunk: (chunk: string) => void,
): Promise<void> {
  const response = await fetch("/api/chat/stream", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to stream");
  }

  if (!response.body) {
    throw new Error("Response body is null");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    onChunk(
      decoder.decode(value, {
        stream: true,
      }),
    );
  }
}
