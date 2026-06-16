import React from 'react';
import { LayoutDashboard, MessageSquare, FileText, User, ChevronRight, Activity } from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ onNavigate }) => {
  return (
    <div className="dashboard-container container animate-fade-in">
      <aside className="sidebar glass-panel">
        <div className="profile-section">
          <div className="avatar">JD</div>
          <div className="profile-info">
            <h4>Jane Doe</h4>
            <span className="role">Software Engineer</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <button className="nav-item active">
            <LayoutDashboard size={20} />
            Overview
          </button>
          <button className="nav-item" onClick={() => onNavigate('chat')}>
            <MessageSquare size={20} />
            Mentor Chat
          </button>
          <button className="nav-item" onClick={() => onNavigate('resume')}>
            <FileText size={20} />
            Resume Review
          </button>
          <button className="nav-item" onClick={() => onNavigate('profile')}>
            <User size={20} />
            Profile
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="btn-secondary w-full" onClick={() => onNavigate('landing')}>
            Sign Out
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <h2>Welcome back, Jane!</h2>
          <p className="text-muted">Here is your career progression overview.</p>
        </header>

        <div className="stats-grid delay-100">
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span className="stat-title">Current Goal</span>
              <Activity className="icon-primary" size={20} />
            </div>
            <div className="stat-value text-gradient">Senior AI Engineer</div>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: '65%' }}></div>
            </div>
            <span className="stat-desc">65% Readiness</span>
          </div>

          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span className="stat-title">Mock Interviews</span>
              <MessageSquare className="icon-secondary" size={20} />
            </div>
            <div className="stat-value">4 Completed</div>
            <span className="stat-desc text-success">+2 this week</span>
          </div>
          
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <span className="stat-title">Skill Gap Analysis</span>
              <FileText className="icon-accent" size={20} />
            </div>
            <div className="stat-value">3 Skills</div>
            <span className="stat-desc text-warning">Needs attention</span>
          </div>
        </div>

        <section className="action-section delay-200">
          <div className="action-card glass-panel">
            <h3>Ready for a Mock Interview?</h3>
            <p>Your mentor is prepared to test you on System Design.</p>
            <button className="btn-primary mt-4" onClick={() => onNavigate('chat')}>
              Start Session <ChevronRight size={18} />
            </button>
          </div>
          
          <div className="recent-activity glass-panel">
            <h3>Recent Feedback</h3>
            <ul className="activity-list">
              <li>
                <div className="activity-indicator success"></div>
                <div className="activity-content">
                  <h4>Resume Tailored</h4>
                  <p>Matched 85% of keywords for "Machine Learning Engineer" role at TechCorp.</p>
                </div>
              </li>
              <li>
                <div className="activity-indicator warning"></div>
                <div className="activity-content">
                  <h4>Interview Feedback</h4>
                  <p>Work on articulating your impact using the STAR method.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
