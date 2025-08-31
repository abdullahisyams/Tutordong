interface HeaderProps {
  userName: string;
}

const Header = ({ userName }: HeaderProps) => (
  <div className="header glass-effect">
    <div className="header-content">
      <div className="header-left">
        <div className="logo-icon">
          <svg fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h1 className="logo-text">TutorDong AI</h1>
          <p className="logo-subtitle">Intelligent Assistant Platform</p>
        </div>
      </div>
      <div className="header-right">
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>Online</span>
        </div>
        <button className="user-button">
          <div className="user-avatar">{userName[0]}</div>
          <span>{userName}</span>
        </button>
      </div>
    </div>
  </div>
);

export default Header;


