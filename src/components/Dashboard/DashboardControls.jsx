import React from 'react';

const DashboardControls = ({ filters, onFiltersChange, resumeCount, onNewResume }) => {
  const handleFilterChange = (key, value) => {
    onFiltersChange(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="dashboard-controls">
      <div className="controls-left">
        <div className="search-box">
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            placeholder="🔍 Search resumes by name or title..."
          />
        </div>
        
        <select
          value={filters.template}
          onChange={(e) => handleFilterChange('template', e.target.value)}
        >
          <option value="">All Templates</option>
          <option value="modern">Modern Professional</option>
          <option value="classic">Classic Business</option>
          <option value="creative">Creative Sidebar</option>
          <option value="executive">Executive Elite</option>
        </select>
        
        <select
          value={filters.sort}
          onChange={(e) => handleFilterChange('sort', e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A-Z</option>
          <option value="template">Template</option>
          <option value="updated">Recently Updated</option>
        </select>
      </div>
      
      <div className="controls-right">
        <span className="resume-counter">
          ({resumeCount} resume{resumeCount !== 1 ? 's' : ''})
        </span>
        <button onClick={onNewResume} className="new-resume-btn">
          + New Resume
        </button>
      </div>
    </div>
  );
};

export default DashboardControls;