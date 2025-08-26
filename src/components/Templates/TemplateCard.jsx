import React from 'react';

const TemplateCard = ({ template, onSelect }) => {
  const renderTemplatePreview = () => {
    switch (template.id) {
      case 'modern':
        return (
          <div className="modern-template">
            <div className="template-header-section">
              <div className="template-name">JOHN SMITH</div>
              <div className="template-title">Software Developer</div>
              <div className="template-contact">📧 john@email.com • 📞 (555) 123-4567</div>
            </div>
            <div className="template-section">
              <div className="section-title">EXPERIENCE</div>
              <div className="template-entry">
                <div className="entry-title">Senior Developer</div>
                <div className="entry-company">Tech Corp • 2020-2023</div>
              </div>
            </div>
            <div className="template-section">
              <div className="section-title">SKILLS</div>
              <div className="skills-preview">
                <span className="skill-item">JavaScript</span>
                <span className="skill-item">React</span>
                <span className="skill-item">Node.js</span>
              </div>
            </div>
          </div>
        );
      
      case 'classic':
        return (
          <div className="classic-template">
            <div className="template-header-section">
              <div className="template-name">SARAH JOHNSON</div>
              <div className="template-title">Marketing Manager</div>
              <div className="template-contact">📧 sarah@email.com • 📞 (555) 987-6543</div>
            </div>
            <div className="template-section">
              <div className="section-title">PROFESSIONAL SUMMARY</div>
              <div className="template-text">Experienced marketing professional with 5+ years...</div>
            </div>
            <div className="template-section">
              <div className="section-title">EXPERIENCE</div>
              <div className="template-entry">
                <div className="entry-title">Marketing Manager</div>
                <div className="entry-company">Business Inc • 2019-2023</div>
              </div>
            </div>
          </div>
        );
      
      case 'creative':
        return (
          <div className="creative-template">
            <div className="template-sidebar">
              <div className="template-name">ALEX CHEN</div>
              <div className="template-title">UX Designer</div>
              <div className="template-contact">
                <div>📧 alex@email.com</div>
                <div>📞 (555) 456-7890</div>
              </div>
              <div className="sidebar-section">
                <div className="section-title">SKILLS</div>
                <div className="skill-bar">
                  <div className="skill-name">Figma</div>
                  <div className="skill-level"></div>
                </div>
                <div className="skill-bar">
                  <div className="skill-name">Adobe XD</div>
                  <div className="skill-level"></div>
                </div>
              </div>
            </div>
            <div className="template-main">
              <div className="template-section">
                <div className="section-title">EXPERIENCE</div>
                <div className="template-entry">
                  <div className="entry-title">Senior UX Designer</div>
                  <div className="entry-company">Design Studio</div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'executive':
        return (
          <div className="executive-template">
            <div className="template-header-section executive-header">
              <div className="template-name">MICHAEL BROWN</div>
              <div className="template-title">Executive Director</div>
              <div className="template-contact">📧 michael@email.com • 📞 (555) 321-0987 • 📍 New York, NY</div>
            </div>
            <div className="template-section">
              <div className="section-title">EXECUTIVE SUMMARY</div>
              <div className="template-text">Strategic leader with 15+ years of experience...</div>
            </div>
            <div className="template-section">
              <div className="section-title">PROFESSIONAL EXPERIENCE</div>
              <div className="template-entry">
                <div className="entry-title">Executive Director</div>
                <div className="entry-company">Fortune 500 Company • 2018-2023</div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="template-card" onClick={onSelect}>
      <div className="template-preview">
        {renderTemplatePreview()}
      </div>
      <div className="template-info">
        <h3>{template.name}</h3>
        <p>{template.description}</p>
        <div className={`template-badge ${template.badgeClass}`}>
          {template.badge}
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;