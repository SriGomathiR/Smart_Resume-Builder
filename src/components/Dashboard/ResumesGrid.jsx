import React from 'react';
import ResumeCard from './ResumeCard';

const ResumesGrid = ({ resumes, onEditResume, onDeleteResume, onNewResume }) => {
  if (resumes.length === 0) {
    return (
      <div className="resumes-container">
        <div className="empty-state">
          <div className="empty-state-icon">📄</div>
          <h3>No resumes yet</h3>
          <p>Create your first professional resume to get started</p>
          <button onClick={onNewResume} className="create-first-btn">
            Create Your First Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="resumes-container">
      <div className="resumes-grid">
        {resumes.map(resume => (
          <ResumeCard
            key={resume.id}
            resume={resume}
            onEdit={() => onEditResume(resume.id)}
            onDelete={() => onDeleteResume(resume.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ResumesGrid;