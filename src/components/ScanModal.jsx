import React, { useState, useEffect } from 'react';
import { X, Shield, Search, CheckCircle, AlertTriangle } from 'lucide-react';
import './ScanModal.css';

const ScanModal = ({ isOpen, onClose }) => {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('Initializing engines...');
    const [steps, setSteps] = useState([
        { id: 1, label: 'Scanning network ports', status: 'pending' },
        { id: 2, label: 'Analyzing packet headers', status: 'pending' },
        { id: 3, label: 'Signature matching', status: 'pending' },
        { id: 4, label: 'Heuristic anomaly detection', status: 'pending' },
    ]);

    useEffect(() => {
        if (!isOpen) {
            setProgress(0);
            setStatus('Initializing engines...');
            setSteps(s => s.map(step => ({ ...step, status: 'pending' })));
            return;
        }

        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setStatus('Scan Complete. 0 New Threats Found.');
                    return 100;
                }

                const next = prev + (Math.random() * 15);
                if (next < 25) setStatus('Scanning network ports...');
                else if (next < 50) {
                    setStatus('Analyzing packet headers...');
                    setSteps(s => s.map(step => step.id === 1 ? { ...step, status: 'complete' } : step));
                }
                else if (next < 75) {
                    setStatus('Signature matching...');
                    setSteps(s => s.map(step => step.id <= 2 ? { ...step, status: 'complete' } : step));
                }
                else {
                    setStatus('Heuristic anomaly detection...');
                    setSteps(s => s.map(step => step.id <= 3 ? { ...step, status: 'complete' } : step));
                }

                return next > 100 ? 100 : next;
            });
        }, 800);

        return () => clearInterval(interval);
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="scan-modal glass-panel">
                <button className="close-btn" onClick={onClose}><X size={20} /></button>

                <div className="modal-content">
                    <div className="scan-icon-wrapper">
                        <div className={`scan-ring ${progress < 100 ? 'spinning' : ''}`}></div>
                        <Search size={40} className="inner-icon" />
                    </div>

                    <h2 className="modal-title">System Scan in Progress</h2>
                    <p className="modal-subtitle">{status}</p>

                    <div className="progress-container">
                        <div className="progress-bar-bg">
                            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                        <span className="progress-percent">{Math.round(progress)}%</span>
                    </div>

                    <div className="scan-steps">
                        {steps.map(step => (
                            <div key={step.id} className={`scan-step ${step.status}`}>
                                {step.status === 'complete' ? <CheckCircle size={16} /> : <div className="dot"></div>}
                                <span>{step.label}</span>
                            </div>
                        ))}
                    </div>

                    {progress === 100 && (
                        <button className="finish-btn" onClick={onClose}>Done</button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ScanModal;
