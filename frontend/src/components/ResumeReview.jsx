import React, { useState } from 'react';
import { ArrowLeft, UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import './ResumeReview.css';

const MOCK_STRENGTHS = [
  "Strong action verbs used in bullet points.",
  "Clear quantification of business impact.",
  "Excellent matching of core technical skills.",
  "Good formatting and clear section headers.",
  "Education section is well-structured.",
  "Relevant project experience highlighted."
];

const MOCK_IMPROVEMENTS = [
  "Missing key industry keywords for senior roles.",
  "The summary section is a bit generic.",
  "Formatting might not parse correctly in older ATS.",
  "Some bullet points are too long and dense.",
  "Lack of soft skills highlighted in the experience.",
  "Consider moving skills section to the top."
];

const ResumeReview = ({ onNavigate }) => {
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, analyzing, complete
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [targetRole, setTargetRole] = useState('');

  const generateAnalysis = () => {
    const score = Math.floor(Math.random() * 36) + 60; // Random score between 60 and 95
    
    // Pick 3 random strengths
    const shuffledStrengths = [...MOCK_STRENGTHS].sort(() => 0.5 - Math.random());
    const selectedStrengths = shuffledStrengths.slice(0, 3);
    
    // Pick 3 random improvements
    const shuffledImprovements = [...MOCK_IMPROVEMENTS].sort(() => 0.5 - Math.random());
    const selectedImprovements = shuffledImprovements.slice(0, 3);
    
    const roleText = targetRole.trim() ? `the ${targetRole.trim()} role` : "your targeted roles";
    let summary = `Needs significant improvements for ${roleText}.`;
    if (score >= 85) summary = `Great fit for ${roleText}!`;
    else if (score >= 75) summary = `Good potential for ${roleText}, just needs some tweaking.`;
    
    setAnalysisData({
      score,
      strengths: selectedStrengths,
      improvements: selectedImprovements,
      summary
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setUploadStatus('uploading');
      
      // Simulate upload
      setTimeout(() => {
        setUploadStatus('analyzing');
        
        // Simulate analysis
        setTimeout(() => {
          generateAnalysis();
          setUploadStatus('complete');
        }, 2500);
      }, 1500);
    }
  };

  return (
    <div className="resume-container container animate-fade-in">
      <header className="resume-header glass-panel">
        <button className="btn-icon" onClick={() => onNavigate('dashboard')}>
          <ArrowLeft size={20} />
        </button>
        <h2>AI Resume Review</h2>
        <div style={{ width: '36px' }}></div> {/* Spacer for centering */}
      </header>

      <main className="resume-content">
        {(uploadStatus === 'idle' || uploadStatus === 'uploading' || uploadStatus === 'analyzing') && (
          <div className="upload-section glass-panel">
            <div className="upload-area">
              {uploadStatus === 'idle' && (
                <>
                  <UploadCloud size={48} className="icon-primary mb-4" />
                  <h3>Upload your Resume</h3>
                  <p className="text-muted mb-4">PDF, DOCX up to 5MB</p>
                  
                  <div style={{ width: '100%', maxWidth: '300px', marginBottom: '1.5rem' }}>
                    <input 
                      type="text" 
                      className="input-glass" 
                      placeholder="Target Role (e.g. Data Scientist)" 
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                    />
                  </div>

                  <label className="btn-primary">
                    Browse Files
                    <input type="file" accept=".pdf,.doc,.docx" hidden onChange={handleFileChange} />
                  </label>
                </>
              )}

              {uploadStatus === 'uploading' && (
                <div className="status-indicator">
                  <div className="spinner"></div>
                  <h3>Uploading {selectedFile?.name}...</h3>
                </div>
              )}

              {uploadStatus === 'analyzing' && (
                <div className="status-indicator">
                  <div className="spinner secondary"></div>
                  <h3>AI Agent is analyzing your resume...</h3>
                  <p className="text-muted">Extracting skills, formatting, and impact metrics.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {uploadStatus === 'complete' && analysisData && (
          <div className="analysis-results animate-fade-in">
            <div className="score-card glass-panel text-center">
              <h3>Overall ATS Score</h3>
              <div 
                className="score-circle" 
                style={{ background: `conic-gradient(var(--color-secondary) ${analysisData.score}%, rgba(255, 255, 255, 0.1) 0)` }}
              >
                <span className="score-value">{analysisData.score}</span>
                <span className="score-max">/100</span>
              </div>
              <p className={`mt-2 ${analysisData.score >= 80 ? 'text-success' : 'text-warning'}`}>
                {analysisData.summary}
              </p>
            </div>

            <div className="feedback-grid">
              <div className="feedback-card glass-panel">
                <div className="card-header">
                  <CheckCircle className="icon-secondary" size={24} />
                  <h3>Strengths</h3>
                </div>
                <ul>
                  {analysisData.strengths.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="feedback-card glass-panel">
                <div className="card-header">
                  <AlertCircle className="icon-accent" size={24} />
                  <h3>Areas to Improve</h3>
                </div>
                <ul>
                  {analysisData.improvements.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="action-footer glass-panel">
              <button className="btn-secondary" onClick={() => { setUploadStatus('idle'); setSelectedFile(null); }}>
                Upload Another Resume
              </button>
              <button className="btn-primary" onClick={() => onNavigate('chat')}>
                Discuss with Mentor
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ResumeReview;
