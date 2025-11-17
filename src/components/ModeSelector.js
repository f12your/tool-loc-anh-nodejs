import React from 'react';
import './ModeSelector.css';

function ModeSelector({ value, onChange }) {
  return (
    <div className="mode-selector">
      <label className="mode-label">⚙️ Chế Độ Lọc</label>
      <div className="mode-options">
        <label className="mode-option">
          <input
            type="radio"
            name="copyMode"
            checked={value === true}
            onChange={() => onChange(true)}
          />
          <span>✅ Copy nếu KHỚP tên file</span>
        </label>
        <label className="mode-option">
          <input
            type="radio"
            name="copyMode"
            checked={value === false}
            onChange={() => onChange(false)}
          />
          <span>❌ Copy nếu KHÔNG khớp tên file</span>
        </label>
      </div>
    </div>
  );
}

export default ModeSelector;

