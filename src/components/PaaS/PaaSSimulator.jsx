import React, { useState, useRef, useEffect } from 'react';
import { Code, Terminal, UploadCloud, CheckCircle2, Loader2, GitBranch, Globe } from 'lucide-react';

const PaaSSimulator = () => {
  const [appName, setAppName] = useState('my-awesome-app');
  const [runtime, setRuntime] = useState('nodejs18');
  const [isDeploying, setIsDeploying] = useState(false);
  const [logs, setLogs] = useState([]);
  const [deployedUrl, setDeployedUrl] = useState(null);
  const terminalRef = useRef(null);

  const runtimes = [
    { id: 'nodejs18', name: 'Node.js 18.x' },
    { id: 'python311', name: 'Python 3.11' },
    { id: 'java17', name: 'Java 17 (Spring Boot)' },
    { id: 'go120', name: 'Go 1.20' }
  ];

  const simulateDeploy = (e) => {
    e.preventDefault();
    setIsDeploying(true);
    setLogs([]);
    setDeployedUrl(null);

    const deploymentSteps = [
      "Initializing deployment environment...",
      `Detecting runtime: ${runtimes.find(r => r.id === runtime).name}`,
      "Fetching source code from repository...",
      "Installing dependencies...",
      "Building application image...",
      "Running security scans...",
      "Provisioning container instances...",
      "Routing traffic to new instances...",
      "Health checks passed. Deployment successful!"
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < deploymentSteps.length) {
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${deploymentSteps[step]}`]);
        step++;
      } else {
        clearInterval(interval);
        setIsDeploying(false);
        setDeployedUrl(`https://${appName}.appengine.sim.io`);
      }
    }, 800);
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="simulator-layout animate-fade-in">
      {/* Left Column: Deploy Config */}
      <div className="simulator-panel glass-panel">
        <div className="panel-header">
          <UploadCloud size={24} className="text-purple" />
          <h2>Deploy Application</h2>
        </div>
        
        <form onSubmit={simulateDeploy} className="provision-form">
          <div className="input-group">
            <label className="input-label">Application Name</label>
            <input 
              type="text" 
              className="input-field"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              required
              disabled={isDeploying}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Runtime Environment</label>
            <select 
              className="input-field"
              value={runtime}
              onChange={(e) => setRuntime(e.target.value)}
              disabled={isDeploying}
            >
              {runtimes.map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Source Code / Branch</label>
            <div className="branch-selector">
              <GitBranch size={16} />
              <span>main</span>
            </div>
            <p className="help-text">In PaaS, you bring the code, we handle the infrastructure.</p>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full mt-4"
            disabled={isDeploying}
            style={{ background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))' }}
          >
            {isDeploying ? (
              <><Loader2 size={18} className="spin" /> Deploying...</>
            ) : (
              <><UploadCloud size={18} /> Deploy to Platform</>
            )}
          </button>
        </form>

        {deployedUrl && (
          <div className="deployment-success animate-fade-in">
            <CheckCircle2 size={32} className="text-green" />
            <h3>Deployment Complete</h3>
            <p>Your application is live at:</p>
            <a href="#" className="deployed-link" onClick={e => e.preventDefault()}>
              <Globe size={14} /> {deployedUrl}
            </a>
          </div>
        )}
      </div>

      {/* Right Column: Build Logs / Terminal */}
      <div className="simulator-panel glass-panel terminal-panel">
        <div className="panel-header">
          <Terminal size={24} className="text-blue" />
          <h2>Build & Deployment Logs</h2>
        </div>

        <div className="terminal-container" ref={terminalRef}>
          {logs.length === 0 && !isDeploying && !deployedUrl ? (
            <div className="terminal-empty">
              <p>Waiting for deployment to start...</p>
              <p className="terminal-muted">$ npm run deploy</p>
            </div>
          ) : (
            <div className="terminal-logs">
              {logs.map((log, i) => (
                <div key={i} className={`log-line ${log.includes('successful') ? 'text-green' : ''}`}>
                  <span className="log-caret">{'>'}</span> {log}
                </div>
              ))}
              {isDeploying && (
                <div className="log-line typing">
                  <span className="log-caret">{'>'}</span> <span className="cursor">_</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaaSSimulator;
