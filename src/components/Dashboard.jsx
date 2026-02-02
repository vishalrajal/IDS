import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
    Zap,
    ShieldAlert,
    Wifi,
    Activity,
    MoreHorizontal,
    ChevronUp,
    ChevronDown
} from 'lucide-react';
import ScanModal from './ScanModal';
import './Dashboard.css';

const data = [
    { time: '10:00', traffic: 400, packets: 240 },
    { time: '10:05', traffic: 300, packets: 139 },
    { time: '10:10', traffic: 200, packets: 980 },
    { time: '10:15', traffic: 278, packets: 390 },
    { time: '10:20', traffic: 189, packets: 480 },
    { time: '10:25', traffic: 239, packets: 380 },
    { time: '10:30', traffic: 349, packets: 430 },
];

const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="stat-card glass-panel">
        <div className="stat-header">
            <div className={`icon-wrapper ${color}`}>
                <Icon size={20} />
            </div>
            <button className="more-btn">
                <MoreHorizontal size={16} />
            </button>
        </div>
        <div className="stat-body">
            <h3 className="stat-title">{title}</h3>
            <div className="stat-value-row">
                <span className="stat-value">{value}</span>
                <span className={`stat-change ${change >= 0 ? 'positive' : 'negative'}`}>
                    {change >= 0 ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {Math.abs(change)}%
                </span>
            </div>
        </div>
    </div>
);

const threatTypes = [
    { type: 'DDoS Attempt', severity: 'critical', action: 'blocked', ips: ['185.22.14.9', '94.12.55.122'] },
    { type: 'Brute Force', severity: 'high', action: 'flagged', ips: ['172.16.0.55', '192.168.1.201'] },
    { type: 'Malware Callback', severity: 'critical', action: 'isolated', ips: ['8.8.4.4', '1.1.1.1'] },
    { type: 'SSH Probe', severity: 'medium', action: 'blocked', ips: ['45.33.12.11', '103.22.19.4'] },
    { type: 'XSS Payload', severity: 'high', action: 'mitigated', ips: ['192.168.5.12', '172.22.4.1'] }
];

const Dashboard = ({ activities, setActivities }) => {
    const [liveData, setLiveData] = useState(data);
    const [isScanModalOpen, setIsScanModalOpen] = useState(false);

    useEffect(() => {
        // Traffic Chart Updates
        const chartInterval = setInterval(() => {
            setLiveData(prev => {
                const newData = [...prev.slice(1), {
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                    traffic: Math.floor(Math.random() * 500) + 100,
                    packets: Math.floor(Math.random() * 800) + 200
                }];
                return newData;
            });
        }, 3000);

        // Dynamic Alert Generator (Every 15s)
        const alertInterval = setInterval(() => {
            const threat = threatTypes[Math.floor(Math.random() * threatTypes.length)];
            const newAlert = {
                id: Date.now(),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                ip: threat.ips[Math.floor(Math.random() * threat.ips.length)],
                type: threat.type,
                severity: threat.severity,
                action: threat.action
            };

            setActivities(prev => [newAlert, ...prev].slice(0, 15)); // Keep last 15 alerts
        }, 15000);

        return () => {
            clearInterval(chartInterval);
            clearInterval(alertInterval);
        };
    }, [setActivities]);

    return (
        <div className="dashboard-content">
            <header className="dashboard-header">
                <div className="header-info">
                    <h1>Security Overview</h1>
                    <p>Real-time threat monitoring and network analysis</p>
                </div>
                <div className="header-actions">
                    <div className="status-badge">
                        <div className="live-indicator"></div>
                        <span>System Active</span>
                    </div>
                    <button className="primary-btn" onClick={() => setIsScanModalOpen(true)}>Full Scan</button>
                </div>
            </header>

            <ScanModal isOpen={isScanModalOpen} onClose={() => setIsScanModalOpen(false)} />

            <div className="stats-grid">
                <StatCard title="Packets/sec" value="12,482" change={12} icon={Activity} color="blue" />
                <StatCard title="Blocked Threats" value={140 + activities.length} change={activities.length} icon={ShieldAlert} color="red" />
                <StatCard title="Active Connections" value="842" change={2} icon={Wifi} color="green" />
                <StatCard title="System Load" value="24%" change={0} icon={Zap} color="orange" />
            </div>

            <div className="charts-grid">
                <div className="chart-container glass-panel">
                    <div className="chart-header">
                        <h3>Network Traffic (Mb/s)</h3>
                        <select className="chart-select">
                            <option>Last 1 hour</option>
                            <option>Last 24 hours</option>
                        </select>
                    </div>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={liveData}>
                                <defs>
                                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#121520', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="traffic" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTraffic)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-container glass-panel">
                    <div className="chart-header">
                        <h3>Threat Severity Distribution</h3>
                    </div>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={liveData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#121520', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                />
                                <Line type="monotone" dataKey="packets" stroke="#ef4444" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="recent-activity glass-panel">
                <div className="panel-header">
                    <h3>Recent Intrusion Attempts</h3>
                    <button className="text-btn">View All</button>
                </div>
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
                                    <ShieldAlert size={14} className={activity.severity} />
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
};

export default Dashboard;
