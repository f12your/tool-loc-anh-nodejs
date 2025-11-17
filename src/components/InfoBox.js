import React from 'react';
import './InfoBox.css';

function InfoBox() {
  return (
    <div className="info-box">
      <p className="info-text">
        📋 Bước 1: Chọn folder có ảnh cần lọc | Bước 2: Chọn folder chứa ảnh đã lọc | Bước 3: Chọn file note chứa danh sách tên file. Tool tự động loại bỏ dấu và ký tự đặc biệt.
      </p>
    </div>
  );
}

export default InfoBox;

