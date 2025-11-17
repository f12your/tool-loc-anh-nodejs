import React from 'react';
import { normalizeReferenceName } from '../utils/normalize';
import './ReferenceList.css';

function ReferenceList({ files }) {
  if (!files || files.length === 0) {
    return null;
  }

  return (
    <div className="reference-list">
      <label className="reference-label">
        Danh sách tên file đã đọc từ file note (đã chuẩn hóa):
      </label>
      <div className="reference-content">
        <p className="reference-count">Đã đọc {files.length} tên file từ file note:</p>
        <div className="reference-items">
          {files.slice(0, 100).map((file, index) => {
            const normalized = normalizeReferenceName(file);
            const hasExt = file.includes('.') && file.split('.').length > 1;
            return (
              <div key={index} className="reference-item">
                {index + 1}. {file} → [{normalized}]{hasExt ? ' (có đuôi)' : ' (không đuôi)'}
              </div>
            );
          })}
          {files.length > 100 && (
            <div className="reference-more">... và {files.length - 100} tên file khác</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReferenceList;

