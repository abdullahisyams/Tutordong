import { useState } from "react";

interface Props {
  setNotification: (n: { type: "success" | "error"; text: string }) => void;
}

const CodeTab = ({ setNotification }: Props) => {
  const [output, setOutput] = useState("");
  const [code, setCode] = useState(`function hello() {\n  console.log("Hello World");\n}`);

  const handleExplain = async () => {
    try {
      setOutput("Explaining code...");
      const res = await fetch("/api/code/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");
      setOutput(data.explanation || "");
      setNotification({ type: "success", text: "Code explained!" });
    } catch (e) {
      setOutput("Failed to explain code.");
      setNotification({ type: "error", text: "Explain failed" });
    }
  };

  return (
    <div className="tab-content active">
      <div className="section-header">
        <h2 className="section-title">Code Intelligence</h2>
        <p className="section-subtitle">Advanced code analysis, optimization, and generation</p>
      </div>

      <div className="code-editor">
        <div className="code-header">
          <div className="code-dots">
            <div className="code-dot red"></div>
            <div className="code-dot yellow"></div>
            <div className="code-dot green"></div>
          </div>
          <span className="code-title">Code Editor</span>
        </div>
        <textarea value={code} onChange={(e)=>setCode(e.target.value)} className="code-textarea" />
      </div>

      <div className="code-actions">
        <button className="secondary-button code-action-button" onClick={handleExplain}>Explain</button>
        <button className="secondary-button code-action-button">Debug</button>
        <button className="secondary-button code-action-button">Optimize</button>
        <button className="elegant-button code-action-button">Generate</button>
      </div>

      <div className="card-elegant output-card">
        <h3 className="output-title">AI Analysis</h3>
        <div className="output-content">{output || "Select an action to analyze your code"}</div>
      </div>
    </div>
  );
};

export default CodeTab;


