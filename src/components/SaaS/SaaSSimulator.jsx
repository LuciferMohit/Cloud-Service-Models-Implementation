import React, { useState } from 'react';
import { LayoutDashboard, CheckSquare, Clock, Plus, Settings, UserCircle, CreditCard, Lock, Sparkles } from 'lucide-react';

const SaaSSimulator = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete Cloud Computing Assignment', status: 'done' },
    { id: 2, text: 'Review Shared Responsibility Model', status: 'todo' },
    { id: 3, text: 'Prepare for practical evaluation', status: 'todo' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [plan, setPlan] = useState('free');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    if (plan === 'free' && tasks.length >= 5) {
      alert("Free plan limited to 5 tasks! Please upgrade.");
      return;
    }

    setTasks([...tasks, { id: Date.now(), text: newTask, status: 'todo' }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'todo' ? 'done' : 'todo' } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="simulator-layout animate-fade-in">
      {/* Left Column: End-User Application */}
      <div className="saas-app glass-panel">
        <div className="saas-header">
          <div className="saas-brand">
            <CheckSquare size={24} className="text-blue" />
            <h2>CloudTasks <span>App</span></h2>
          </div>
          <div className="saas-user">
            <span className="saas-badge">{plan.toUpperCase()} PLAN</span>
            <UserCircle size={28} />
          </div>
        </div>

        <div className="saas-content">
          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              className="task-input"
              placeholder="What needs to be done?"
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              <Plus size={18} /> Add
            </button>
          </form>

          <div className="task-list">
            {tasks.map(task => (
              <div key={task.id} className={`task-item ${task.status === 'done' ? 'completed' : ''}`}>
                <div className="task-checkbox" onClick={() => toggleTask(task.id)}>
                  {task.status === 'done' && <CheckSquare size={18} className="text-green" />}
                  {task.status === 'todo' && <div className="checkbox-empty"></div>}
                </div>
                <span className="task-text">{task.text}</span>
                <button className="task-delete" onClick={() => deleteTask(task.id)}>×</button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="saas-footer">
          <p className="help-text">In SaaS, you just use the software. You don't manage servers, runtimes, or code.</p>
        </div>
      </div>

      {/* Right Column: Account & Billing (SaaS specific concepts) */}
      <div className="simulator-panel glass-panel">
        <div className="panel-header">
          <CreditCard size={24} className="text-green" />
          <h2>Subscription & Billing</h2>
        </div>

        <div className="pricing-cards">
          <div className={`pricing-card ${plan === 'free' ? 'active' : ''}`} onClick={() => setPlan('free')}>
            <div className="plan-name">Basic</div>
            <div className="plan-price">$0<span>/mo</span></div>
            <ul className="plan-features">
              <li><CheckSquare size={14} className="text-green" /> Up to 5 Tasks</li>
              <li><CheckSquare size={14} className="text-green" /> Standard Support</li>
              <li className="disabled"><Lock size={14} /> Team Collaboration</li>
              <li className="disabled"><Lock size={14} /> AI Assistant</li>
            </ul>
            {plan === 'free' && <div className="current-plan-badge">Current Plan</div>}
          </div>

          <div className={`pricing-card pro ${plan === 'pro' ? 'active' : ''}`} onClick={() => setPlan('pro')}>
            <div className="plan-name flex-center gap-2"><Sparkles size={16} className="text-purple" /> Pro</div>
            <div className="plan-price">$9.99<span>/mo</span></div>
            <ul className="plan-features">
              <li><CheckSquare size={14} className="text-green" /> Unlimited Tasks</li>
              <li><CheckSquare size={14} className="text-green" /> Priority Support</li>
              <li><CheckSquare size={14} className="text-green" /> Team Collaboration</li>
              <li className="disabled"><Lock size={14} /> AI Assistant</li>
            </ul>
            {plan === 'pro' ? <div className="current-plan-badge">Current Plan</div> : <button className="btn btn-outline w-full mt-4">Upgrade</button>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SaaSSimulator;
