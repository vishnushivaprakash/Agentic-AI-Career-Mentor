import React from 'react';
import { ArrowLeft, User, Briefcase, Mail, MapPin, Edit3, Award, Settings } from 'lucide-react';
import './Profile.css';

const Profile = ({ onNavigate }) => {
  return (
    <div className="profile-container container animate-fade-in">
      <header className="profile-header glass-panel">
        <button className="btn-icon" onClick={() => onNavigate('dashboard')}>
          <ArrowLeft size={20} />
        </button>
        <h2>Your Profile</h2>
        <button className="btn-icon">
          <Edit3 size={20} />
        </button>
      </header>

      <main className="profile-content">
        <div className="profile-sidebar glass-panel">
          <div className="profile-avatar-large">
            <span>JD</span>
          </div>
          <h3 className="profile-name">Jane Doe</h3>
          <p className="profile-title text-gradient">Software Engineer</p>
          
          <div className="profile-details-list">
            <div className="detail-item">
              <Mail size={16} className="text-muted" />
              <span>jane.doe@example.com</span>
            </div>
            <div className="detail-item">
              <MapPin size={16} className="text-muted" />
              <span>San Francisco, CA</span>
            </div>
            <div className="detail-item">
              <Briefcase size={16} className="text-muted" />
              <span>3 Years Experience</span>
            </div>
          </div>

          <button className="btn-primary w-full mt-4">Edit Details</button>
        </div>

        <div className="profile-main-area">
          <section className="glass-panel profile-section delay-100">
            <h3>About Me</h3>
            <p className="text-muted leading-relaxed">
              Passionate software engineer transitioning into the AI/ML space. Currently working on full-stack development with a focus on scalable systems. Looking to leverage my engineering background to build intelligent, agentic applications.
            </p>
          </section>

          <section className="glass-panel profile-section delay-200">
            <div className="section-header">
              <h3>Technical Skills</h3>
              <Award className="icon-secondary" size={20} />
            </div>
            <div className="skills-container">
              <span className="skill-tag">JavaScript / TypeScript</span>
              <span className="skill-tag">React & Next.js</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag primary">Python</span>
              <span className="skill-tag primary">TensorFlow</span>
              <span className="skill-tag secondary">System Design</span>
              <span className="skill-tag">AWS</span>
            </div>
          </section>

          <section className="glass-panel profile-section delay-300">
            <h3>Career Goals</h3>
            <div className="goal-card">
              <div className="goal-info">
                <h4>Senior AI Engineer</h4>
                <p className="text-muted">Targeting roles involving LLM orchestration and Agentic AI.</p>
              </div>
              <div className="goal-status">
                <span className="status-badge success">On Track</span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Profile;
