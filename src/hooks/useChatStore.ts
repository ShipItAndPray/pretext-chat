import { useMemo, useState } from "react";

import type { ChatMessage } from "../types";

export function useChatStore(initialMessages: ChatMessage[] = []) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  return useMemo(
    () => ({
      messages,
      setMessages,
      appendMessage: (message: ChatMessage) => {
        setMessages((current) => [...current, message]);
      },
      updateMessage: (id: string, updater: (message: ChatMessage) => ChatMessage) => {
        setMessages((current) =>
          current.map((message) => (message.id === id ? updater(message) : message))
        );
      }
    }),
    [messages]
  );
}
