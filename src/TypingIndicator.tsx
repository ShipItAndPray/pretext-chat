const typingKeyframes = `
@keyframes pretext-typing-bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-6px); }
}
`;

const dotStyle = (delay: number): React.CSSProperties => ({
  display: "inline-block",
  width: 8,
  height: 8,
  borderRadius: "50%",
  background: "#999",
  animation: `pretext-typing-bounce 1.4s ease-in-out ${delay}s infinite`
});

export function TypingIndicator() {
  return (
    <>
      <style>{typingKeyframes}</style>
      <div style={{ display: "inline-flex", gap: 4, padding: "10px 14px", alignItems: "center" }}>
        <span style={dotStyle(0)} />
        <span style={dotStyle(0.2)} />
        <span style={dotStyle(0.4)} />
      </div>
    </>
  );
}
