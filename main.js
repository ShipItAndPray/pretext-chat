import React, { useEffect, useMemo, useRef } from "react";
import { createRoot } from "react-dom/client";
import { ChatContainer, useChatStore } from "./dist/index.js";

const e = React.createElement;

function DemoApp() {
  const seededMessages = useMemo(() => [
    {
      id: "seed-1",
      role: "assistant",
      content: "This demo uses the package itself. Send a message and the assistant will stream a reply into the virtualized list.",
      timestamp: Date.now() - 10000
    },
    {
      id: "seed-2",
      role: "user",
      content: "What does Pretext help with here?",
      timestamp: Date.now() - 9000
    },
    {
      id: "seed-3",
      role: "assistant",
      content: "Predictable text measurement, shrinkwrapped bubbles, and better behavior while the response is still growing.",
      timestamp: Date.now() - 8000
    }
  ], []);

  const store = useChatStore(seededMessages);
  const timers = useRef(new Set());

  useEffect(() => () => {
    for (const timer of timers.current) {
      window.clearInterval(timer);
    }
    timers.current.clear();
  }, []);

  function startAssistantReply(prompt) {
    const assistantId = `assistant-${crypto.randomUUID()}`;
    const baseReply = [
      "Pretext keeps the layout decision arithmetic-heavy instead of DOM-heavy.",
      "That matters when chat bubbles re-wrap during streaming or when the history is long enough that virtualization becomes mandatory.",
      `You asked: ${prompt}`
    ].join(" ");

    const words = baseReply.split(" ");
    let index = 0;

    store.appendMessage({
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      isStreaming: true
    });

    const timer = window.setInterval(() => {
      index += 1;
      store.updateMessage(assistantId, (message) => ({
        ...message,
        content: words.slice(0, index).join(" "),
        isStreaming: index < words.length
      }));

      if (index >= words.length) {
        window.clearInterval(timer);
        timers.current.delete(timer);
      }
    }, 45);

    timers.current.add(timer);
  }

  const onSend = (text) => {
    store.appendMessage({
      id: `user-${crypto.randomUUID()}`,
      role: "user",
      content: text,
      timestamp: Date.now()
    });
    startAssistantReply(text);
  };

  return e("main", { className: "page" }, [
    e("section", { key: "hero", className: "hero" }, [
      e("div", { key: "copy" }, [
        e("div", { key: "eyebrow", className: "eyebrow" }, "GitHub Pages demo"),
        e("h1", { key: "title" }, "@shipitandpray/pretext-chat"),
        e("p", { key: "lede", className: "lede" }, "A React chat UI that uses Pretext for message measurement, bubble sizing, and virtualized history behavior."),
        e("div", { key: "pills", className: "pill-row" }, [
          e("span", { key: "a", className: "pill" }, "Virtualized message list"),
          e("span", { key: "b", className: "pill" }, "Streaming demo"),
          e("span", { key: "c", className: "pill" }, "Pretext sizing")
        ])
      ]),
      e("div", { key: "shell", className: "chat-shell" }, e(ChatContainer, {
        messages: store.messages,
        onSend,
        style: { height: "640px" }
      }))
    ])
  ]);
}

createRoot(document.getElementById("app")).render(e(DemoApp));
