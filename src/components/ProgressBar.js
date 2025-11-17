import React from 'react';
import './ProgressBar.css';

function ProgressBar({ visible }) {
  if (!visible) return null;

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div className="progress-fill"></div>
      </div>
    </div>
  );
}

export default ProgressBar;

