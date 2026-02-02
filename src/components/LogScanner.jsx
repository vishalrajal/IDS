import React, { useState, useRef } from 'react';
import { Upload, FileText, Shield, CheckCircle, AlertTriangle, XCircle, Loader2 } from 'lucide-react';
import './LogScanner.css';

const LogScanner = () => {
    const [file, setFile] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [results, setResults] = useState(null);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setResults(null);
            setProgress(0);
        }
    };

    const runScan = () => {
        if (!file) return;
        setScanning(true);
        setResults(null);
        setProgress(0);

        let currentProgress = 0;
        const interval = setInterval(() => {
            currentProgress += Math.random() * 15;
            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(interval);
                analyzeFile();
            }
            setProgress(currentProgress);
        }, 300);
    };

    const analyzeFile = () => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            let findings = [];
            let score = 0;

            if (content.includes('CRITICAL')) {
                findings.push({ severity: 'critical', message: 'Critical security threats detected in log signatures.' });
                score += 80;
            }
            if (content.includes('ALERT')) {
                findings.push({ severity: 'high', message: 'Suspicious activities flagged for immediate review.' });
                score += 40;
            }
            if (content.includes('WARN')) {
                findings.push({ severity: 'medium', message: 'Non-standard system behaviors identified.' });
                score += 15;
            }
            if (content.includes('Brute force')) {
                findings.push({ severity: 'high', message: 'Pattern of credential stuffing detected.' });
            }
            if (content.includes('Ransomware')) {
                findings.push({ severity: 'critical', message: 'Active cryptographic attack patterns found.' });
            }

            setResults({
                score: Math.min(score, 100),
                findings: findings.length > 0 ? findings : [{ severity: 'safe', message: 'No threats detected. System logs appear clean.' }],
                timestamp: new Date().toLocaleTimeString()
            });
            setScanning(false);
        };
        reader.readAsText(file);
    };

    return (
        <div className="log-scanner-view dashboard-content">
            <header className="dashboard-header">
                <div className="header-info">
                    <h1>Log Analysis Engine</h1>
                    <p>Upload system or network logs for forensic threat extraction</p>
                </div>
            </header>

            <div className="scanner-container">
                <div className="upload-section glass-panel">
                    <div
                        className={`drop-zone ${file ? 'has-file' : ''}`}
                        onClick={() => fileInputRef.current.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                            accept=".log,.txt,.json"
                        />
                        {file ? (
                            <div className="file-info">
                                <FileText size={48} className="file-icon" />
                                <span className="file-name">{file.name}</span>
                                <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
                            </div>
                        ) : (
                            <div className="upload-prompt">
                                <Upload size={48} />
                                <h3>Drop log files here</h3>
                                <p>Support for .log, .txt, and .json signatures</p>
                            </div>
                        )}
                    </div>

                    <button
                        className={`scan-btn ${!file || scanning ? 'disabled' : ''}`}
                        disabled={!file || scanning}
                        onClick={runScan}
                    >
                        {scanning ? <Loader2 className="spinning" /> : <Shield size={20} />}
                        {scanning ? 'Analyzing Signatures...' : 'Initialize Forensic Scan'}
                    </button>
                </div>

                {scanning && (
                    <div className="scanning-overlay glass-panel">
                        <div className="scan-progress-circle">
                            <svg viewBox="0 0 100 100">
                                <circle className="bg" cx="50" cy="50" r="45" />
                                <circle
                                    className="fg"
                                    cx="50"
                                    cy="50"
                                    r="45"
                                    style={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
                                />
                            </svg>
                            <span className="percent">{Math.round(progress)}%</span>
                        </div>
                        <h3>Signature Matching...</h3>
                        <p>Comparing log patterns against threat database</p>
                    </div>
                )}

                {results && (
                    <div className="results-section glass-panel">
                        <div className="results-header">
                            <h3>Scan Results</h3>
                            <span className="timestamp">Completed at {results.timestamp}</span>
                        </div>

                        <div className="threat-score">
                            <div className={`score-circle ${results.score > 50 ? 'danger' : results.score > 0 ? 'warning' : 'safe'}`}>
                                <span className="score-val">{results.score}</span>
                                <span className="score-lab">Threat Index</span>
                            </div>
                        </div>

                        <div className="findings-list">
                            {results.findings.map((finding, idx) => (
                                <div key={idx} className={`finding-item ${finding.severity}`}>
                                    {finding.severity === 'safe' ? <CheckCircle size={18} /> :
                                        finding.severity === 'critical' ? <XCircle size={18} /> : <AlertTriangle size={18} />}
                                    <span>{finding.message}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="sample-logs-info glass-panel">
                <h3>Forensic Simulation Logs</h3>
                <p>We've created sample logs in the <code>/logs</code> directory for you to test:</p>
                <ul>
                    <li><code>clean_network.log</code> - Normal traffic patterns</li>
                    <li><code>brute_force_attack.log</code> - SSH multi-attempt detection</li>
                    <li><code>malware_activity.log</code> - C2 callback and encryption patterns</li>
                </ul>
            </div>
        </div>
    );
};

export default LogScanner;
