import { useState } from "react";

interface Props {
  setNotification: (n: { type: "success" | "error"; text: string }) => void;
}

const TutorTab = ({ setNotification }: Props) => {
  const [messages, setMessages] = useState<{ sender: "user" | "ai"; text: string }[]>([
    { sender: "ai", text: "Welcome! I'm your AI learning companion." },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;
    const userText = input;
    setMessages([...messages, { sender: "user", text: userText }]);
    setInput("");
    (async () => {
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: userText, context: "" })
        });
        const data = await res.json();
        const ai = data?.answer || "(no answer)";
        setMessages((prev) => [...prev, { sender: "ai", text: ai }]);
        setNotification({ type: "success", text: "AI replied" });
      } catch (e) {
        setMessages((prev) => [...prev, { sender: "ai", text: "Sorry, something went wrong." }]);
        setNotification({ type: "error", text: "Chat failed" });
      }
    })();
  };

  return (
    <div className="tab-content active">
      <div className="section-header">
        <h2 className="section-title">AI Learning Companion</h2>
        <p className="section-subtitle">Interactive tutoring based on your uploaded documents</p>
      </div>

      <div className="card-elegant chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`chat-message ${m.sender === "ai" ? "ai-message" : "user-message"}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="chat-input-container">
        <input className="chat-input" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="elegant-button send-button" onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default TutorTab;


