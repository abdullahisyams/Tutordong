interface NotificationProps {
  type: "success" | "error";
  text: string;
  onClose: () => void;
}

const Notification = ({ type, text, onClose }: NotificationProps) => (
  <div className={`notification ${type}`}>
    <div className="notification-content">
      <span>{text}</span>
      <button onClick={onClose} style={{ marginLeft: "10px", color: "white" }}>✖</button>
    </div>
  </div>
);

export default Notification;


