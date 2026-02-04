import { Bell, Menu, Search, User } from 'lucide-react';
import './Header.css';

export function Header({ title, user, onMenuClick }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="header-menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <h1 className="header-title">{title}</h1>
      </div>

      <div className="header-right">
        <div className="header-search">
          <Search size={18} className="header-search-icon" />
          <input
            type="text"
            placeholder="Cerca..."
            className="header-search-input"
          />
        </div>

        <button className="header-icon-btn">
          <Bell size={20} />
          <span className="header-notification-dot" />
        </button>

        <div className="header-user">
          <div className="header-avatar">
            <User size={20} />
          </div>
          <div className="header-user-info">
            <span className="header-user-name">{user?.name || 'Utente'}</span>
            <span className="header-user-role">{user?.role || 'Guest'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
