import { useState } from "react";
import FloatingBackground from "./components/FloatingBackground";
import Header from "./components/Header";
import TabNav from "./components/Tabs/TabNav";
import DocumentsTab from "./components/Tabs/DocumentsTab";
import TutorTab from "./components/Tabs/TutorTab";
import CodeTab from "./components/Tabs/CodeTab";
import Notification from "./components/Notification";
import "./index.css";

function App() {
  const [activeTab, setActiveTab] = useState<"documents" | "tutor" | "code">("documents");
  const [notification, setNotification] = useState<{ type: "success" | "error"; text: string } | null>(null);

  return (
    <div>
      <FloatingBackground />
      <div className="container">
        <Header userName="John Doe" />
        <div className="main-content glass-effect">
          <TabNav activeTab={activeTab} setActiveTab={setActiveTab} />

          {activeTab === "documents" && <DocumentsTab setNotification={setNotification} />}
          {activeTab === "tutor" && <TutorTab setNotification={setNotification} />}
          {activeTab === "code" && <CodeTab setNotification={setNotification} />}
        </div>
      </div>

      {notification && (
        <Notification type={notification.type} text={notification.text} onClose={() => setNotification(null)} />
      )}
    </div>
  );
}

export default App;
