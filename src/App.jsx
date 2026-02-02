import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NetworkTopology from './components/NetworkTopology';
import Analysis from './components/Analysis';
import LogScanner from './components/LogScanner';
import './App.css';

const initialActivity = [
  { id: 1, time: '23:02:12', ip: '192.168.1.45', type: 'Port Scanning', severity: 'high', action: 'blocked' },
  { id: 2, time: '23:00:05', ip: '45.12.2.18', type: 'SQL Injection', severity: 'critical', action: 'mitigated' },
  { id: 3, time: '22:55:33', ip: '10.0.0.12', type: 'Unauthorized Login', severity: 'medium', action: 'flagged' },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activities, setActivities] = useState(initialActivity);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard activities={activities} setActivities={setActivities} />;
      case 'alerts':
        return (
          <div className="dashboard-content">
            <header className="dashboard-header">
              <div className="header-info">
                <h1>Threat Alerts Registry</h1>
                <p>History of all detected security incidents</p>
              </div>
            </header>
            <div className="recent-activity glass-panel">
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Source IP</th>
                    <th>Threat Type</th>
                    <th>Severity</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map(activity => (
                    <tr key={activity.id} className="activity-row">
                      <td>{activity.time}</td>
                      <td>{activity.ip}</td>
                      <td className="threat-type-cell">
                        {activity.type}
                      </td>
                      <td><span className={`severity ${activity.severity}`}>{activity.severity}</span></td>
                      <td><span className={`action-tag ${activity.action}`}>{activity.action}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'network':
        return (
          <div className="dashboard-content">
            <header className="dashboard-header">
              <div className="header-info">
                <h1>Network Topology</h1>
                <p>Monitor infrastructure health and connection routes</p>
              </div>
            </header>
            <NetworkTopology />
          </div>
        );
      case 'forensics':
        return <LogScanner />;
      case 'analysis':
        return <Analysis />;
      default:
        return <Dashboard activities={activities} setActivities={setActivities} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} alertCount={activities.length} />
      <main className="main-content">
        <div className="top-search-bar">
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search logs, IPs, or threat types..." />
          </div>
          <div className="top-meta">
            <div className="notification-bell">
              <span className="badge">{activities.length}</span>
              🔔
            </div>
            <div className="date-display">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
