# @shipitandpray/pretext-chat

Pretext-powered chat UI components for React.

This package is aimed at AI-style conversation interfaces where text changes frequently, message history grows large, and the usual DOM-measurement loop starts to feel brittle. It uses Pretext for message sizing and wrapping so bubble dimensions and virtual list ranges can be derived from text metrics instead of post-render layout reads.

## Why this package exists

Chat interfaces usually run into the same set of problems:

- streaming responses make surrounding layout jump
- large histories become slow to scroll
- bubble widths feel inconsistent
- auto-scroll breaks when the user scrolls up mid-stream

`@shipitandpray/pretext-chat` packages the useful primitives for those problems into one React-first library.

## Features

- `ChatContainer` for a full chat shell with message list and composer
- `MessageList` with virtualized rendering and precomputed heights
- `MessageBubble` for shrinkwrapped bubbles
- `StreamingMessage` for token-by-token assistant output
- `TypingIndicator` for pending assistant activity
- `InputBar` for the composer UI
- `useMessageHeights` for incremental message measurement
- `useAutoScroll` for bottom-stick behavior
- `useStreamingLayout` for current-response updates
- `useChatStore` for a small local message store

## Install

```bash
npm install @shipitandpray/pretext-chat @chenglou/pretext react
```

## Demo

Live demo:

- `https://shipitandpray.github.io/pretext-chat/`

The demo shows:

- a working chat container
- virtualized message history
- simulated assistant streaming
- bottom-stick behavior when new content arrives

## Quick start

```tsx
import { useState } from "react";
import { ChatContainer, type ChatMessage } from "@shipitandpray/pretext-chat";

export function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Ask me something and I will stream a response.",
      timestamp: Date.now()
    }
  ]);

  const onSend = (text: string) => {
    const userId = crypto.randomUUID();
    const assistantId = crypto.randomUUID();

    setMessages((current) => [
      ...current,
      { id: userId, role: "user", content: text, timestamp: Date.now() },
      { id: assistantId, role: "assistant", content: "", timestamp: Date.now(), isStreaming: true }
    ]);

    const tokens = ("This response is being streamed token by token using a normal React state update loop. ").split(" ");
    let index = 0;

    const timer = window.setInterval(() => {
      index += 1;
      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                content: tokens.slice(0, index).join(" "),
                isStreaming: index < tokens.length
              }
            : message
        )
      );

      if (index >= tokens.length) {
        window.clearInterval(timer);
      }
    }, 50);
  };

  return <ChatContainer messages={messages} onSend={onSend} />;
}
```

## API

### `ChatMessage`

```ts
interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  status?: "sending" | "sent" | "error";
  isStreaming?: boolean;
}
```

### `ChatContainer`

Top-level component that composes the message list and composer.

Props:

- `messages`
- `onSend`
- `config`
- `className`
- `style`
- `renderMessage`

Use it when you want one high-level component to own the viewport and input area.

### `MessageList`

Virtualized message list that uses precomputed heights from Pretext-aware measurement.

Best for:

- long conversation histories
- chat replay screens
- internal assistant tools with audit logs

### `MessageBubble`

Renders one shrinkwrapped chat bubble using measured width and height derived from content and bubble padding.

### `StreamingMessage`

Special-case renderer for the currently growing assistant message. The current implementation keeps the component surface small and delegates most sizing logic to the same measurement path as regular messages.

### `TypingIndicator`

Small assistant placeholder UI for waiting states.

### `InputBar`

Basic composer with textarea and send button. This is intentionally unopinionated so it can be restyled or replaced if needed.

### `useMessageHeights(messages, config)`

Builds and maintains message heights, cumulative offsets, and visible ranges for virtualization.

### `useAutoScroll(scrollTop, scrollHeight, viewportHeight)`

Tracks whether the view should stay pinned to the bottom and when to show a jump-to-bottom affordance.

### `useStreamingLayout(message, config, onHeightChange)`

Measures the streaming message as it changes and can notify the parent when height changes.

### `useChatStore(initialMessages?)`

Small convenience store for local chat demos or lightweight apps that do not need external state management.

## Design notes

This package uses Pretext to answer layout questions before the browser needs to correct them after paint. The benefit is not that React stops rendering; the benefit is that the components can render with stable sizing decisions instead of measuring after the fact.

That matters most in chat because:

- bubbles wrap unpredictably as text grows
- one streaming message can keep forcing downstream layout changes
- long lists become expensive if every scroll frame depends on fresh DOM reads

## Performance model

The intended model is:

1. measure message text from content and width
2. store heights and offsets
3. render only the visible range
4. remeasure only the message that changed

That keeps work proportional to the actual update instead of the entire history.

## Styling model

The package ships inline default styles for speed of adoption, but the public surface is still simple enough to wrap in your own design system. If you want strict visual control, the easiest path is usually:

- use `ChatContainer` and `MessageList` as-is
- override `renderMessage`
- replace or restyle `InputBar`

## Local development

```bash
npm install
npm run check
npm run build
npm test
```

## GitHub Pages deployment

The repo includes a Pages workflow that:

1. installs dependencies
2. builds the library
3. assembles a static demo with the generated `dist/`
4. deploys that demo to GitHub Pages

The published demo imports the built package output rather than a separate handwritten bundle.

## Limitations

- The current package focuses on one-column chat interfaces, not arbitrary timeline layouts.
- It assumes you can provide a stable width for measurement.
- The included `InputBar` is intentionally minimal.
- The current `StreamingMessage` implementation shares rendering with the normal bubble path rather than providing a separate renderer tree.

## Good fits

Use this package when you are building:

- LLM chat products
- customer support assistants
- internal operator copilots
- searchable conversation archives

## License

MIT
