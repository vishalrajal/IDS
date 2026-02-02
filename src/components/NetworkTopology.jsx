import React from 'react';
import { Share2, Server, Laptop, Globe, Shield } from 'lucide-react';
import './NetworkTopology.css';

const Node = ({ icon: Icon, label, status, x, y, type }) => (
    <div
        className={`network-node ${type}`}
        style={{ left: `${x}%`, top: `${y}%` }}
    >
        <div className="node-icon-wrapper">
            <Icon size={24} />
            <div className={`status-dot ${status}`}></div>
        </div>
        <span className="node-label">{label}</span>
    </div>
);

const NetworkTopology = () => {
    return (
        <div className="network-topology glass-panel">
            <header className="panel-header">
                <h3>Live Network Topology</h3>
                <div className="topology-legend">
                    <span className="legend-item"><div className="dot safe"></div> Secure</span>
                    <span className="legend-item"><div className="dot warning"></div> Suspicious</span>
                    <span className="legend-item"><div className="dot danger"></div> Under Attack</span>
                </div>
            </header>

            <div className="topology-map">
                <svg className="connection-lines">
                    {/* Main Gateway */}
                    <line x1="50%" y1="10%" x2="50%" y2="40%" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="2" strokeDasharray="5,5" />
                    {/* Subnet Links */}
                    <line x1="50%" y1="40%" x2="20%" y2="70%" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
                    <line x1="50%" y1="40%" x2="50%" y2="70%" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
                    <line x1="50%" y1="40%" x2="80%" y2="70%" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
                </svg>

                <Node icon={Globe} label="External Gateway" status="safe" x={45} y={5} type="external" />
                <Node icon={Shield} label="Main Firewall" status="safe" x={45} y={35} type="core" />

                <Node icon={Server} label="Data Center A" status="safe" x={15} y={65} type="internal" />
                <Node icon={Server} label="Data Center B" status="warning" x={45} y={65} type="internal" />
                <Node icon={Laptop} label="User Subnet" status="danger" x={75} y={65} type="internal" />

                <div className="attack-vector-line">
                    <div className="pulse-dot"></div>
                </div>
            </div>

            <div className="topology-footer">
                <div className="node-stat">
                    <span className="stat-label">Total Nodes</span>
                    <span className="stat-val">128</span>
                </div>
                <div className="node-stat">
                    <span className="stat-label">Active Connections</span>
                    <span className="stat-val">2,410</span>
                </div>
                <button className="secondary-btn">Refresh Map</button>
            </div>
        </div>
    );
};

export default NetworkTopology;
