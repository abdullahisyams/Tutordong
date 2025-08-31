import { useState } from "react";

interface Props {
  setNotification: (n: { type: "success" | "error"; text: string }) => void;
}

const DocumentsTab = ({ setNotification }: Props) => {
  const [summary, setSummary] = useState("");
  const [text, setText] = useState("");
  const [style, setStyle] = useState<"short" | "detailed" | "bullets">("short");

  const handleGenerate = async () => {
    if (!text.trim()) {
      setNotification({ type: "error", text: "Please enter or upload text first." });
      return;
    }
    try {
      setSummary("Generating summary...");
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, style }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");
      setSummary(data.summary || "");
      setNotification({ type: "success", text: "Summary generated successfully! ✨" });
    } catch (e) {
      setNotification({ type: "error", text: "Failed to generate summary" });
    }
  };

  return (
    <div className="tab-content active">
      <div className="section-header">
        <h2 className="section-title">Document Intelligence</h2>
        <p className="section-subtitle">Upload documents or paste text for AI-powered analysis and summarization</p>
      </div>

      <div className="button-grid">
        <button className="elegant-button" onClick={() => document.getElementById("fileInput")?.click()}>Upload Document</button>
        <input id="fileInput" type="file" accept=".txt,.md,.json" style={{ display: "none" }} onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => setText(String(reader.result || ""));
          reader.readAsText(file);
        }} />
        <button className="secondary-button" onClick={() => {
          const sample = "Paste or upload your content here...";
          setText((t) => (t ? t : sample));
        }}>Paste Text</button>
      </div>

      <div className="card-elegant">
        <h3 className="card-title">Summary Configuration</h3>
        <div className="radio-group">
          <label className="radio-item"><input type="radio" name="summaryStyle" checked={style==="short"} onChange={()=>setStyle("short")} className="radio-input" /> <span className="radio-label">Concise Summary</span></label>
          <label className="radio-item"><input type="radio" name="summaryStyle" checked={style==="detailed"} onChange={()=>setStyle("detailed")} className="radio-input" /> <span className="radio-label">Detailed Analysis</span></label>
          <label className="radio-item"><input type="radio" name="summaryStyle" checked={style==="bullets"} onChange={()=>setStyle("bullets")} className="radio-input" /> <span className="radio-label">Key Points</span></label>
        </div>
      </div>

      <div className="card-elegant" style={{ marginTop: 16 }}>
        <textarea className="text-area" placeholder="Paste your text content here..." value={text} onChange={(e)=>setText(e.target.value)} />
      </div>

      <button className="elegant-button full-width-button" onClick={handleGenerate}>Generate AI Summary</button>

      <div className="card-elegant output-card">
        <h3 className="output-title">AI Summary</h3>
        <div className="output-content">{summary || "Upload a document or paste text to begin"}</div>
      </div>
    </div>
  );
};

export default DocumentsTab;


