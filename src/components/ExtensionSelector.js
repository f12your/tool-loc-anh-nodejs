import React from 'react';
import './ExtensionSelector.css';

function ExtensionSelector({ extensions, selected, onChange }) {
  const handleToggle = (ext) => {
    onChange({
      ...selected,
      [ext]: !selected[ext]
    });
  };

  const handleSelectAll = () => {
    const newSelected = { ...selected };
    Object.keys(newSelected).forEach(ext => {
      newSelected[ext] = true;
    });
    onChange(newSelected);
  };

  const handleDeselectAll = () => {
    const newSelected = { ...selected };
    Object.keys(newSelected).forEach(ext => {
      newSelected[ext] = false;
    });
    onChange(newSelected);
  };

  return (
    <div className="extension-selector">
      <label className="extension-label">📎 Chọn Đuôi File Muốn Lọc</label>
      <div className="extension-scroll-container">
        <div className="extension-groups">
          {Object.entries(extensions).map(([groupName, exts]) => (
            <div key={groupName} className="extension-group">
              <div className="extension-group-label">{groupName}:</div>
              <div className="extension-checkboxes">
                {exts.map(ext => (
                  <label key={ext} className="extension-checkbox">
                    <input
                      type="checkbox"
                      checked={selected[ext] || false}
                      onChange={() => handleToggle(ext)}
                    />
                    <span>{ext.toUpperCase()}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="extension-buttons">
        <button className="extension-btn-select" onClick={handleSelectAll}>
          Chọn Tất Cả
        </button>
        <button className="extension-btn-deselect" onClick={handleDeselectAll}>
          Bỏ Chọn Tất Cả
        </button>
      </div>
    </div>
  );
}

export default ExtensionSelector;

