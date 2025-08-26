import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const ResumePreview = ({ formData, template }) => {
  const previewRef = useRef();

  const generateResumeHTML = () => {
    // Build contact section
    let contactHtml = `<span>📞 ${formData.phone || 'Phone'}</span><span>📧 ${formData.email || 'Email'}</span>`;
    if (formData.location) contactHtml += `<span>📍 ${formData.location}</span>`;
    if (formData.linkedin) contactHtml += `<span>🔗 LinkedIn</span>`;
    if (formData.github) contactHtml += `<span>💻 GitHub</span>`;
    
    // Build education section
    let educationHtml = '';
    formData.education.forEach(edu => {
      if (edu.degree || edu.school) {
        educationHtml += `
          <div className="resume-entry">
            <h4>${edu.degree || 'Degree'}</h4>
            <div className="details">${edu.school || 'Institution'}${edu.year ? ' • ' + edu.year : ''}${edu.grade ? ' • ' + edu.grade : ''}</div>
          </div>
        `;
      }
    });
    
    // Build experience section
    let experienceHtml = '';
    formData.experience.forEach(exp => {
      if (exp.title || exp.company) {
        experienceHtml += `
          <div className="resume-entry">
            <h4>${exp.title || 'Job Title'}</h4>
            <div className="details">${exp.company || 'Company'}${exp.start || exp.end ? ' • ' + (exp.start || '') + (exp.end ? ' - ' + exp.end : ' - Present') : ''}</div>
            ${exp.desc ? '<p>' + exp.desc + '</p>' : ''}
          </div>
        `;
      }
    });
    
    // Build skills section
    let skillsHtml = '<div className="skills-container">';
    if (formData.techSkills) {
      formData.techSkills.split(',').forEach(skill => {
        skillsHtml += `<div className="skill-tag">${skill.trim()}</div>`;
      });
    }
    if (formData.softSkills) {
      formData.softSkills.split(',').forEach(skill => {
        skillsHtml += `<div className="skill-tag">${skill.trim()}</div>`;
      });
    }
    skillsHtml += '</div>';
    
    // Build projects section
    let projectsHtml = '';
    formData.projects.forEach(proj => {
      if (proj.name) {
        projectsHtml += `
          <div className="resume-entry">
            <h4>${proj.name}</h4>
            <div className="details">${proj.duration || 'Duration'}${proj.tech ? ' • ' + proj.tech : ''}</div>
            ${proj.desc ? '<p>' + proj.desc + '</p>' : ''}
          </div>
        `;
      }
    });
    
    const fullName = formData.fullName || 'Your Name';
    const jobTitle = formData.jobTitle || 'Professional Title';
    const summary = formData.summary || 'Your professional summary will appear here...';
    
    // Generate template-specific HTML
    switch (template) {
      case 'modern':
        return (
          <>
            <div className="resume-title-section modern-header">
              <div className="resume-name">{fullName}</div>
              <div className="resume-job-title">{jobTitle}</div>
              <div className="resume-contact-info" dangerouslySetInnerHTML={{ __html: contactHtml }} />
            </div>
            
            {summary && (
              <div className="resume-section">
                <h3>Professional Summary</h3>
                <p>{summary}</p>
              </div>
            )}
            
            {experienceHtml && (
              <div className="resume-section">
                <h3>Work Experience</h3>
                <div dangerouslySetInnerHTML={{ __html: experienceHtml }} />
              </div>
            )}
            
            {educationHtml && (
              <div className="resume-section">
                <h3>Education</h3>
                <div dangerouslySetInnerHTML={{ __html: educationHtml }} />
              </div>
            )}
            
            {(formData.techSkills || formData.softSkills) && (
              <div className="resume-section">
                <h3>Skills</h3>
                <div dangerouslySetInnerHTML={{ __html: skillsHtml }} />
              </div>
            )}
            
            {projectsHtml && (
              <div className="resume-section">
                <h3>Projects</h3>
                <div dangerouslySetInnerHTML={{ __html: projectsHtml }} />
              </div>
            )}
          </>
        );
      
      case 'creative':
        return (
          <div className="creative-layout">
            <div className="creative-sidebar">
              <div className="creative-header">
                <div className="resume-name">{fullName}</div>
                <div className="resume-job-title">{jobTitle}</div>
              </div>
              
              <div className="creative-contact">
                <h3>Contact</h3>
                <div className="contact-item">📞 {formData.phone || 'Phone'}</div>
                <div className="contact-item">📧 {formData.email || 'Email'}</div>
                {formData.location && <div className="contact-item">📍 {formData.location}</div>}
                {formData.linkedin && <div className="contact-item">🔗 LinkedIn</div>}
                {formData.github && <div className="contact-item">💻 GitHub</div>}
              </div>
              
              {(formData.techSkills || formData.softSkills) && (
                <div className="creative-skills-section">
                  <h3>Skills</h3>
                  <div className="creative-skills">
                    {formData.techSkills && formData.techSkills.split(',').map((skill, index) => (
                      <div key={index} className="skill-bar-item">
                        <div className="skill-name">{skill.trim()}</div>
                        <div className="skill-progress">
                          <div className="skill-fill" style={{ width: `${Math.floor(Math.random() * 30) + 70}%` }}></div>
                        </div>
                      </div>
                    ))}
                    {formData.softSkills && formData.softSkills.split(',').map((skill, index) => (
                      <div key={index} className="skill-bar-item">
                        <div className="skill-name">{skill.trim()}</div>
                        <div className="skill-progress">
                          <div className="skill-fill" style={{ width: `${Math.floor(Math.random() * 30) + 70}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="creative-main">
              {summary && (
                <div className="resume-section">
                  <h3>Professional Summary</h3>
                  <p>{summary}</p>
                </div>
              )}
              
              {experienceHtml && (
                <div className="resume-section">
                  <h3>Experience</h3>
                  <div dangerouslySetInnerHTML={{ __html: experienceHtml }} />
                </div>
              )}
              
              {educationHtml && (
                <div className="resume-section">
                  <h3>Education</h3>
                  <div dangerouslySetInnerHTML={{ __html: educationHtml }} />
                </div>
              )}
              
              {projectsHtml && (
                <div className="resume-section">
                  <h3>Projects</h3>
                  <div dangerouslySetInnerHTML={{ __html: projectsHtml }} />
                </div>
              )}
            </div>
          </div>
        );
      
      default:
        return (
          <>
            <div className="resume-title-section">
              <div className="resume-name">{fullName}</div>
              <div className="resume-job-title">{jobTitle}</div>
              <div className="resume-contact-info" dangerouslySetInnerHTML={{ __html: contactHtml }} />
            </div>
            
            {summary && (
              <div className="resume-section">
                <h3>Professional Summary</h3>
                <p>{summary}</p>
              </div>
            )}
            
            {experienceHtml && (
              <div className="resume-section">
                <h3>Work Experience</h3>
                <div dangerouslySetInnerHTML={{ __html: experienceHtml }} />
              </div>
            )}
            
            {educationHtml && (
              <div className="resume-section">
                <h3>Education</h3>
                <div dangerouslySetInnerHTML={{ __html: educationHtml }} />
              </div>
            )}
            
            {(formData.techSkills || formData.softSkills) && (
              <div className="resume-section">
                <h3>Skills</h3>
                <div dangerouslySetInnerHTML={{ __html: skillsHtml }} />
              </div>
            )}
            
            {projectsHtml && (
              <div className="resume-section">
                <h3>Projects</h3>
                <div dangerouslySetInnerHTML={{ __html: projectsHtml }} />
              </div>
            )}
          </>
        );
    }
  };

  const downloadPDF = async () => {
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
      pdf.save(`${formData.fullName || 'Resume'}_${template}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('There was an error generating the PDF. Please try again.');
    }
  };

  return (
    <div className="preview-panel">
      <div className="section-header">📄 Resume Preview</div>
      <div ref={previewRef} className="resume-output">
        {generateResumeHTML()}
      </div>
      <button className="download-btn" onClick={downloadPDF}>
        📄 Download PDF
      </button>
    </div>
  );
};

export default ResumePreview;
