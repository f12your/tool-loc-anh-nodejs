import React from 'react';
import './FileSelector.css';

function FileSelector({ value, onChange, onLoad }) {
  const handleBrowse = async () => {
    const file = await window.electronAPI.selectFile();
    if (file) {
      onChange(file);
    }
  };

  return (
    <div className="file-selector">
      <label className="file-label">3️⃣ 📝 File Note Chứa Tên File Cần Lọc</label>
      <div className="file-input-group">
        <input
          type="text"
          className="file-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Chọn file note..."
          readOnly
        />
        <button className="file-browse-btn" onClick={handleBrowse}>
          Chọn File
        </button>
        <button className="file-load-btn" onClick={onLoad}>
          Tải Danh Sách
        </button>
      </div>
    </div>
  );
}

export default FileSelector;

