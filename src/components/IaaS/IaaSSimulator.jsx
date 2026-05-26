import React, { useState, useEffect } from 'react';
import { Server, Cpu, HardDrive, MemoryStick, Play, Square, Trash2, Plus, DollarSign } from 'lucide-react';

const IaaSSimulator = () => {
  const [instances, setInstances] = useState([]);
  const [newVm, setNewVm] = useState({ name: 'web-server-1', cpu: 2, ram: 4, storage: 50 });
  const [isProvisioning, setIsProvisioning] = useState(false);

  const calculateCost = (cpu, ram, storage) => {
    return ((cpu * 0.05) + (ram * 0.02) + (storage * 0.005)).toFixed(2);
  };

  const handleProvision = (e) => {
    e.preventDefault();
    setIsProvisioning(true);
    
    // Simulate API delay
    setTimeout(() => {
      const instance = {
        id: Math.random().toString(36).substr(2, 9),
        name: newVm.name,
        cpu: newVm.cpu,
        ram: newVm.ram,
        storage: newVm.storage,
        status: 'running',
        ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
        costPerHour: calculateCost(newVm.cpu, newVm.ram, newVm.storage)
      };
      
      setInstances([...instances, instance]);
      setIsProvisioning(false);
      setNewVm({ ...newVm, name: `server-${instances.length + 2}` });
    }, 1500);
  };

  const toggleStatus = (id) => {
    setInstances(instances.map(inst => {
      if (inst.id === id) {
        return { ...inst, status: inst.status === 'running' ? 'stopped' : 'running' };
      }
      return inst;
    }));
  };

  const deleteInstance = (id) => {
    setInstances(instances.filter(inst => inst.id !== id));
  };

  const totalCost = instances
    .filter(i => i.status === 'running')
    .reduce((acc, curr) => acc + parseFloat(curr.costPerHour), 0)
    .toFixed(2);

  return (
    <div className="simulator-layout animate-fade-in">
      {/* Left Column: Provisioning */}
      <div className="simulator-panel glass-panel">
        <div className="panel-header">
          <Server size={24} className="text-blue" />
          <h2>Provision New Instance</h2>
        </div>
        
        <form onSubmit={handleProvision} className="provision-form">
          <div className="input-group">
            <label className="input-label">Instance Name</label>
            <input 
              type="text" 
              className="input-field"
              value={newVm.name}
              onChange={(e) => setNewVm({...newVm, name: e.target.value})}
              required
            />
          </div>
          
          <div className="input-group">
            <label className="input-label flex-between">
              <span>CPU Cores</span>
              <span className="badge">{newVm.cpu} vCPU</span>
            </label>
            <input 
              type="range" 
              min="1" max="16" step="1"
              className="slider"
              value={newVm.cpu}
              onChange={(e) => setNewVm({...newVm, cpu: parseInt(e.target.value)})}
            />
          </div>

          <div className="input-group">
            <label className="input-label flex-between">
              <span>Memory (RAM)</span>
              <span className="badge">{newVm.ram} GB</span>
            </label>
            <input 
              type="range" 
              min="1" max="64" step="1"
              className="slider"
              value={newVm.ram}
              onChange={(e) => setNewVm({...newVm, ram: parseInt(e.target.value)})}
            />
          </div>

          <div className="input-group">
            <label className="input-label flex-between">
              <span>Storage</span>
              <span className="badge">{newVm.storage} GB</span>
            </label>
            <input 
              type="range" 
              min="10" max="1000" step="10"
              className="slider"
              value={newVm.storage}
              onChange={(e) => setNewVm({...newVm, storage: parseInt(e.target.value)})}
            />
          </div>

          <div className="cost-estimate">
            <span>Estimated Cost</span>
            <span className="cost-value">${calculateCost(newVm.cpu, newVm.ram, newVm.storage)}/hr</span>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full mt-4"
            disabled={isProvisioning}
          >
            {isProvisioning ? 'Provisioning...' : <><Plus size={18} /> Provision Instance</>}
          </button>
        </form>
      </div>

      {/* Right Column: Instances List */}
      <div className="simulator-panel glass-panel">
        <div className="panel-header flex-between">
          <div className="flex-center gap-2">
            <HardDrive size={24} className="text-purple" />
            <h2>Running Instances</h2>
          </div>
          <div className="total-cost badge">
            <DollarSign size={16} /> {totalCost}/hr total
          </div>
        </div>

        <div className="instances-list">
          {instances.length === 0 ? (
            <div className="empty-state">
              <Server size={48} />
              <p>No instances provisioned yet.<br/>Create one from the left panel.</p>
            </div>
          ) : (
            instances.map(inst => (
              <div key={inst.id} className="instance-card glass-panel">
                <div className="instance-header">
                  <div className="instance-title">
                    <div className={`status-dot ${inst.status}`}></div>
                    <h3>{inst.name}</h3>
                  </div>
                  <div className="instance-actions">
                    <button 
                      className={`icon-btn ${inst.status === 'running' ? 'text-red' : 'text-green'}`}
                      onClick={() => toggleStatus(inst.id)}
                      title={inst.status === 'running' ? 'Stop' : 'Start'}
                    >
                      {inst.status === 'running' ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                    </button>
                    <button 
                      className="icon-btn text-muted hover-red"
                      onClick={() => deleteInstance(inst.id)}
                      title="Terminate"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="instance-details">
                  <div className="detail-item">
                    <Cpu size={14} /> {inst.cpu} vCPU
                  </div>
                  <div className="detail-item">
                    <MemoryStick size={14} /> {inst.ram} GB
                  </div>
                  <div className="detail-item">
                    <HardDrive size={14} /> {inst.storage} GB
                  </div>
                  <div className="detail-item">
                    IP: {inst.status === 'running' ? inst.ip : '---'}
                  </div>
                </div>
                <div className="instance-cost">
                  ${inst.costPerHour}/hr
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default IaaSSimulator;
