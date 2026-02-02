import React from 'react';
import {
  LayoutDashboard,
  ShieldAlert,
  Network,
  Database,
  Activity,
  Settings,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab, alertCount }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Monitor', icon: LayoutDashboard },
    { id: 'alerts', label: 'Alerts', icon: ShieldAlert, count: alertCount },
    { id: 'network', label: 'Network', icon: Network },
    { id: 'forensics', label: 'Forensics', icon: Database },
    { id: 'analysis', label: 'Analytics', icon: Activity },
    { id: 'settings', label: 'System', icon: Settings },
  ];

  return (
    <div className="sidebar">
      <div className="logo-container">
        <ShieldCheck className="logo-icon" size={32} />
        <span className="logo-text">AEGIS-IDS</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon size={20} />
            <span className="nav-label">{item.label}</span>
            {item.count && <span className="nav-badge">{item.count}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">AD</div>
          <div className="user-info">
            <span className="user-name">Admin</span>
            <span className="user-status">Online</span>
          </div>
        </div>
        <button className="logout-btn">
          <LogOut size={18} />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
