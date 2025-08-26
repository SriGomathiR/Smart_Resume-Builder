import React from 'react';

const ResumeCard = ({ resume, onEdit, onDelete }) => {
  const templateNames = {
    modern: 'Modern Professional',
    classic: 'Classic Business',
    creative: 'Creative Sidebar',
    executive: 'Executive Elite'
  };
  
  const templateBadgeClasses = {
    modern: '',
    classic: 'classic-badge',
    creative: 'creative-badge',
    executive: 'executive-badge'
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleView = () => {
    // Create modal for viewing resume
    alert('View functionality would open a modal with the full resume preview');
  };

  const handleDownload = () => {
    // Increment download count and trigger PDF download
    alert('Download functionality would generate and download PDF');
  };

  return (
    <div className="resume-card">
      <div className="resume-card-header">
        <div className="resume-card-title">
          {resume.data.fullName || 'Untitled Resume'}
        </div>
        <div className="resume-card-subtitle">
          {resume.data.jobTitle || 'Professional Title'}
        </div>
        <div className="resume-card-meta">
          <span>Updated: {formatDate(resume.updatedAt)}</span>
          <span className={`template-badge-small ${templateBadgeClasses[resume.template]}`}>
            {templateNames[resume.template]}
          </span>
        </div>
      </div>
      
      <div className="resume-card-preview">
        {/* Mini preview of resume content */}
        <div style={{ fontSize: '10px', lineHeight: 1.2 }}>
          <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
            {resume.data.fullName || 'Name'}
          </div>
          <div style={{ color: '#667eea', marginBottom: '8px' }}>
            {resume.data.jobTitle || 'Title'}
          </div>
          <div style={{ fontSize: '8px', color: '#666' }}>
            <div>Experience: {resume.data.experience?.length || 0} entries</div>
            <div>Education: {resume.data.education?.length || 0} entries</div>
            <div>Skills: {resume.data.techSkills ? resume.data.techSkills.split(',').length : 0} listed</div>
          </div>
        </div>
      </div>
      
      <div className="resume-card-actions">
        <button className="action-btn primary" onClick={onEdit}>
          Edit
        </button>
        <button className="action-btn secondary" onClick={handleView}>
          View
        </button>
        <button className="action-btn secondary" onClick={handleDownload}>
          Download
        </button>
        <button className="action-btn danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;

