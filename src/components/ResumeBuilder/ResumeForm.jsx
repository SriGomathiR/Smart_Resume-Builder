import React from 'react';

const ResumeForm = ({ formData, onChange }) => {
  const handleInputChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  const handleArrayChange = (arrayName, index, field, value) => {
    const newArray = [...formData[arrayName]];
    newArray[index] = { ...newArray[index], [field]: value };
    onChange({ ...formData, [arrayName]: newArray });
  };

  const addArrayItem = (arrayName, defaultItem) => {
    const newArray = [...formData[arrayName], defaultItem];
    onChange({ ...formData, [arrayName]: newArray });
  };

  const removeArrayItem = (arrayName, index) => {
    const newArray = formData[arrayName].filter((_, i) => i !== index);
    onChange({ ...formData, [arrayName]: newArray });
  };

  return (
    <div className="form-panel">
      <form>
        {/* Personal Information */}
        <div className="section-header">👤 Personal Information</div>
        
        <div className="input-group">
          <label>Full Name *</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            required
          />
        </div>
        
        <div className="input-group">
          <label>Professional Title</label>
          <input
            type="text"
            value={formData.jobTitle}
            onChange={(e) => handleInputChange('jobTitle', e.target.value)}
            placeholder="e.g., Software Developer"
          />
        </div>
        
        <div className="input-row">
          <div className="input-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Email Address *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              required
            />
          </div>
        </div>
        
        <div className="input-group">
          <label>Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            placeholder="City, State, Country"
          />
        </div>
        
        <div className="input-row">
          <div className="input-group">
            <label>LinkedIn URL</label>
            <input
              type="url"
              value={formData.linkedin}
              onChange={(e) => handleInputChange('linkedin', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>GitHub URL</label>
            <input
              type="url"
              value={formData.github}
              onChange={(e) => handleInputChange('github', e.target.value)}
            />
          </div>
        </div>

        {/* Professional Summary */}
        <div className="section-header">🎯 Professional Summary</div>
        <div className="input-group">
          <label>Career Objective</label>
          <textarea
            value={formData.summary}
            onChange={(e) => handleInputChange('summary', e.target.value)}
            placeholder="2-4 lines summarizing your skills, achievements, and career goals"
          />
        </div>

        {/* Education */}
        <div className="section-header">🎓 Education</div>
        {formData.education.map((edu, index) => (
          <div key={index} className="dynamic-item">
            {formData.education.length > 1 && (
              <button
                type="button"
                className="remove-item"
                onClick={() => removeArrayItem('education', index)}
              >
                Remove
              </button>
            )}
            <div className="input-row">
              <div className="input-group">
                <label>Degree/Course</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Institution</label>
                <input
                  type="text"
                  value={edu.school}
                  onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)}
                />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Graduation Year</label>
                <input
                  type="number"
                  value={edu.year}
                  onChange={(e) => handleArrayChange('education', index, 'year', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>CGPA/Percentage</label>
                <input
                  type="text"
                  value={edu.grade}
                  onChange={(e) => handleArrayChange('education', index, 'grade', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="add-item-btn"
          onClick={() => addArrayItem('education', { degree: '', school: '', year: '', grade: '' })}
        >
          + Add Education
        </button>

        {/* Work Experience */}
        <div className="section-header">💼 Work Experience</div>
        {formData.experience.map((exp, index) => (
          <div key={index} className="dynamic-item">
            {formData.experience.length > 1 && (
              <button
                type="button"
                className="remove-item"
                onClick={() => removeArrayItem('experience', index)}
              >
                Remove
              </button>
            )}
            <div className="input-row">
              <div className="input-group">
                <label>Job Title</label>
                <input
                  type="text"
                  value={exp.title}
                  onChange={(e) => handleArrayChange('experience', index, 'title', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)}
                />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Start Date</label>
                <input
                  type="month"
                  value={exp.start}
                  onChange={(e) => handleArrayChange('experience', index, 'start', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>End Date</label>
                <input
                  type="month"
                  value={exp.end}
                  onChange={(e) => handleArrayChange('experience', index, 'end', e.target.value)}
                />
              </div>
            </div>
            <div className="input-group">
              <label>Key Responsibilities & Achievements</label>
              <textarea
                value={exp.desc}
                onChange={(e) => handleArrayChange('experience', index, 'desc', e.target.value)}
                placeholder="Describe your key responsibilities and achievements"
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          className="add-item-btn"
          onClick={() => addArrayItem('experience', { title: '', company: '', start: '', end: '', desc: '' })}
        >
          + Add Experience
        </button>

        {/* Skills */}
        <div className="section-header">⚡ Skills</div>
        <div className="input-group">
          <label>Technical Skills</label>
          <textarea
            value={formData.techSkills}
            onChange={(e) => handleInputChange('techSkills', e.target.value)}
            placeholder="Programming languages, tools, frameworks (comma separated)"
          />
        </div>
        <div className="input-group">
          <label>Soft Skills</label>
          <textarea
            value={formData.softSkills}
            onChange={(e) => handleInputChange('softSkills', e.target.value)}
            placeholder="Leadership, communication, teamwork (comma separated)"
          />
        </div>

        {/* Projects */}
        <div className="section-header">🚀 Projects</div>
        {formData.projects.map((proj, index) => (
          <div key={index} className="dynamic-item">
            {formData.projects.length > 1 && (
              <button
                type="button"
                className="remove-item"
                onClick={() => removeArrayItem('projects', index)}
              >
                Remove
              </button>
            )}
            <div className="input-row">
              <div className="input-group">
                <label>Project Name</label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => handleArrayChange('projects', index, 'name', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Duration/Year</label>
                <input
                  type="text"
                  value={proj.duration}
                  onChange={(e) => handleArrayChange('projects', index, 'duration', e.target.value)}
                />
              </div>
            </div>
            <div className="input-group">
              <label>Technologies Used</label>
              <input
                type="text"
                value={proj.tech}
                onChange={(e) => handleArrayChange('projects', index, 'tech', e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Description</label>
              <textarea
                value={proj.desc}
                onChange={(e) => handleArrayChange('projects', index, 'desc', e.target.value)}
                placeholder="Brief description of the project and your role"
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          className="add-item-btn"
          onClick={() => addArrayItem('projects', { name: '', duration: '', tech: '', desc: '' })}
        >
          + Add Project
        </button>
      </form>
    </div>
  );
};

export default ResumeForm;

