import type { CSSProperties, ReactNode } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  status?: "sending" | "sent" | "error";
  isStreaming?: boolean;
}

export interface ChatConfig {
  font?: string;
  maxBubbleWidth?: number;
  lineHeight?: number;
  userBubbleColor?: string;
  assistantBubbleColor?: string;
  userTextColor?: string;
  assistantTextColor?: string;
  bubblePadding?: { x: number; y: number };
  bubbleBorderRadius?: number;
  messageGap?: number;
  groupGap?: number;
}

export interface ChatContainerProps {
  messages: ChatMessage[];
  onSend: (text: string) => void;
  config?: ChatConfig;
  className?: string;
  style?: CSSProperties;
  renderMessage?: (msg: ChatMessage) => ReactNode;
}

export interface VisibleRange {
  start: number;
  end: number;
  offsetY: number;
}
