import React from 'react';
import { Layers, User, Cloud } from 'lucide-react';

const EducationalDashboard = () => {
  const models = [
    {
      name: 'On-Premises',
      description: 'You manage everything.',
      layers: [
        { name: 'Applications', user: true },
        { name: 'Data', user: true },
        { name: 'Runtime', user: true },
        { name: 'Middleware', user: true },
        { name: 'O/S', user: true },
        { name: 'Virtualization', user: true },
        { name: 'Servers', user: true },
        { name: 'Storage', user: true },
        { name: 'Networking', user: true },
      ]
    },
    {
      name: 'Infrastructure as a Service (IaaS)',
      description: 'Cloud provider manages physical infrastructure.',
      layers: [
        { name: 'Applications', user: true },
        { name: 'Data', user: true },
        { name: 'Runtime', user: true },
        { name: 'Middleware', user: true },
        { name: 'O/S', user: true },
        { name: 'Virtualization', user: false },
        { name: 'Servers', user: false },
        { name: 'Storage', user: false },
        { name: 'Networking', user: false },
      ]
    },
    {
      name: 'Platform as a Service (PaaS)',
      description: 'Cloud provider manages runtime and below.',
      layers: [
        { name: 'Applications', user: true },
        { name: 'Data', user: true },
        { name: 'Runtime', user: false },
        { name: 'Middleware', user: false },
        { name: 'O/S', user: false },
        { name: 'Virtualization', user: false },
        { name: 'Servers', user: false },
        { name: 'Storage', user: false },
        { name: 'Networking', user: false },
      ]
    },
    {
      name: 'Software as a Service (SaaS)',
      description: 'Cloud provider manages everything.',
      layers: [
        { name: 'Applications', user: false },
        { name: 'Data', user: false },
        { name: 'Runtime', user: false },
        { name: 'Middleware', user: false },
        { name: 'O/S', user: false },
        { name: 'Virtualization', user: false },
        { name: 'Servers', user: false },
        { name: 'Storage', user: false },
        { name: 'Networking', user: false },
      ]
    }
  ];

  return (
    <div className="edu-dashboard">
      <div className="edu-header">
        <Layers size={32} color="var(--accent-purple)" />
        <h2>Shared Responsibility Model</h2>
        <p>Understanding who manages what in different cloud service models.</p>
      </div>

      <div className="legend">
        <div className="legend-item">
          <div className="legend-box user-managed">
            <User size={16} />
          </div>
          <span>You Manage</span>
        </div>
        <div className="legend-item">
          <div className="legend-box provider-managed">
            <Cloud size={16} />
          </div>
          <span>Provider Manages</span>
        </div>
      </div>

      <div className="models-grid">
        {models.map((model, idx) => (
          <div key={idx} className="model-column glass-panel">
            <div className="model-header">
              <h3>{model.name}</h3>
              <p>{model.description}</p>
            </div>
            <div className="layers-container">
              {model.layers.map((layer, lIdx) => (
                <div 
                  key={lIdx} 
                  className={`layer ${layer.user ? 'user-managed' : 'provider-managed'}`}
                >
                  {layer.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationalDashboard;
