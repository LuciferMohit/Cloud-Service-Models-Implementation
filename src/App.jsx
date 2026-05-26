import React, { useState } from 'react';
import { Cloud, Server, Code, LayoutDashboard, BookOpen } from 'lucide-react';
import EducationalDashboard from './components/Educational/EducationalDashboard';
import IaaSSimulator from './components/IaaS/IaaSSimulator';
import PaaSSimulator from './components/PaaS/PaaSSimulator';
import SaaSSimulator from './components/SaaS/SaaSSimulator';

function App() {
  const [activeTab, setActiveTab] = useState('edu');

  const tabs = [
    { id: 'edu', label: 'Shared Responsibility', icon: <BookOpen size={20} /> },
    { id: 'iaas', label: 'IaaS Simulator', icon: <Server size={20} /> },
    { id: 'paas', label: 'PaaS Simulator', icon: <Code size={20} /> },
    { id: 'saas', label: 'SaaS Simulator', icon: <LayoutDashboard size={20} /> },
  ];

  return (
    <div className="app-container">
      <header className="app-header glass-panel">
        <div className="header-brand">
          <Cloud size={32} color="var(--accent-blue)" />
          <h1>Cloud Models <span>Simulator</span></h1>
        </div>
        <nav className="header-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        <div className="animate-fade-in">
          {activeTab === 'edu' && <EducationalDashboard />}
          {activeTab === 'iaas' && <IaaSSimulator />}
          {activeTab === 'paas' && <PaaSSimulator />}
          {activeTab === 'saas' && <SaaSSimulator />}
        </div>
      </main>
    </div>
  );
}

export default App;
