import React from 'react';

const DemoSection = () => {
  const playDemo = (type) => {
    const demoData = {
      'form-filling': {
        title: '📝 Smart Form Filling Demo',
        description: 'Watch how easy it is to fill out your resume information with our intelligent form system!'
      },
      'live-preview': {
        title: '👁️ Live Preview Demo',
        description: 'See your resume update in real-time as you type - no need to refresh or wait!'
      }
    };

    const demo = demoData[type];
    alert(`🎬 ${demo.title}\n\n${demo.description}\n\nThis would show a live demo of the ${type} feature.`);
  };

  return (
    <div className="demo-section">
      <div className="demo-content">
        <div className="logo" style={{ position: 'relative' }}>
          🚀
          <div className="sparkle" style={{ top: '10px', left: '10%' }}></div>
          <div className="sparkle" style={{ top: '20px', left: '20%' }}></div>
          <div className="sparkle" style={{ top: '15px', left: '40%' }}></div>
          <div className="sparkle" style={{ top: '25px', left: '60%' }}></div>
          <div className="sparkle" style={{ top: '10px', left: '80%' }}></div>
        </div>
        <h1 className="demo-title">Resume Builder Pro</h1>
        <p className="demo-subtitle">Create professional resumes in minutes</p>
        
        <div className="demo-video" onClick={() => playDemo('form-filling')}>
          <div className="video-placeholder">
            <div className="play-button">
              <div className="play-icon"></div>
            </div>
            <div className="video-title">📝 Smart Form Filling</div>
          </div>
        </div>
        
        <div className="demo-video" onClick={() => playDemo('live-preview')}>
          <div className="video-placeholder">
            <div className="play-button">
              <div className="play-icon"></div>
            </div>
            <div className="video-title">👁️ Live Preview Updates</div>
          </div>
        </div>
        
        <ul className="features-list">
          <li>Professional templates</li>
          <li>Real-time preview</li>
          <li>PDF download</li>
          <li>Auto-save functionality</li>
          <li>Mobile responsive</li>
        </ul>
      </div>
    </div>
  );
};

export default DemoSection;