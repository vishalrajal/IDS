import React from 'react';
import { Brain, Fingerprint, Zap, ShieldCheck } from 'lucide-react';
import './Analysis.css';

const Analysis = () => {
    return (
        <div className="analysis-view dashboard-content">
            <header className="dashboard-header">
                <div className="header-info">
                    <h1>AI Threat Intelligence</h1>
                    <p>Advanced behavioral analysis and pattern recognition</p>
                </div>
            </header>

            <div className="analysis-grid">
                <div className="analysis-card glass-panel">
                    <div className="card-header">
                        <Brain className="card-icon" />
                        <h3>Neural Engine Status</h3>
                    </div>
                    <div className="ai-status">
                        <div className="ai-pulse"></div>
                        <span>Learning Patterns...</span>
                    </div>
                    <p className="card-desc">Analyzing 15,240 packet signatures per second. Baseline established for 42 nodes.</p>
                </div>

                <div className="analysis-card glass-panel">
                    <div className="card-header">
                        <Fingerprint className="card-icon" />
                        <h3>Identity Verification</h3>
                    </div>
                    <div className="identity-stats">
                        <div className="stat">
                            <span className="val">99.8%</span>
                            <span className="lab">Auth Accuracy</span>
                        </div>
                        <div className="stat">
                            <span className="val">2</span>
                            <span className="lab">Anomalies Detected</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="threat-logs glass-panel">
                <h3>AI-Flagged Behavioral Anomalies</h3>
                <div className="log-entries">
                    <div className="log-entry">
                        <div className="log-type high">Lateral Movement</div>
                        <div className="log-details">
                            <strong>Source: USER-LAPTOP-04</strong>
                            <span>Attempting to access restricted database ports via unusual route.</span>
                        </div>
                        <div className="log-confidence">Confidence: 84%</div>
                    </div>
                    <div className="log-entry">
                        <div className="log-type med">Exfiltration Attempt</div>
                        <div className="log-details">
                            <strong>Source: NODE-SERVER-B</strong>
                            <span>High volume egress traffic detected to unknown IP in Eastern Europe.</span>
                        </div>
                        <div className="log-confidence">Confidence: 62%</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analysis;
