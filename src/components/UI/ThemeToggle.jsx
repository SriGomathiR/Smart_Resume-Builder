import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = () => {
  const { isLightOn, toggleTheme } = useTheme();

  return (
    <div className="light-bulb-container" onClick={toggleTheme}>
      <div className="light-bulb">
        <div className="rope">
          <div className="rope-end"></div>
        </div>
        <div className={`bulb-glass ${isLightOn ? 'on' : ''}`}></div>
        <div className="bulb-base"></div>
      </div>
    </div>
  );
};

export default ThemeToggle;