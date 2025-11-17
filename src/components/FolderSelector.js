import React from 'react';
import './FolderSelector.css';

function FolderSelector({ title, value, onChange }) {
  const handleBrowse = async () => {
    const folder = await window.electronAPI.selectFolder();
    if (folder) {
      onChange(folder);
    }
  };

  return (
    <div className="folder-selector">
      <label className="folder-label">{title}</label>
      <div className="folder-input-group">
        <input
          type="text"
          className="folder-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Chọn folder..."
          readOnly
        />
        <button className="folder-browse-btn" onClick={handleBrowse}>
          Chọn Folder
        </button>
      </div>
    </div>
  );
}

export default FolderSelector;

