interface TabNavProps {
  activeTab: "documents" | "tutor" | "code";
  setActiveTab: (tab: "documents" | "tutor" | "code") => void;
}

const TabNav = ({ activeTab, setActiveTab }: TabNavProps) => (
  <div className="tab-nav">
    <button onClick={() => setActiveTab("documents")} className={`tab-button ${activeTab === "documents" ? "active" : ""}`}>
      <div className="tab-icon">📄 <span>Documents</span></div>
    </button>
    <button onClick={() => setActiveTab("tutor")} className={`tab-button ${activeTab === "tutor" ? "active" : ""}`}>
      <div className="tab-icon">🎓 <span>AI Tutor</span></div>
    </button>
    <button onClick={() => setActiveTab("code")} className={`tab-button ${activeTab === "code" ? "active" : ""}`}>
      <div className="tab-icon">💻 <span>Code Helper</span></div>
    </button>
  </div>
);

export default TabNav;


