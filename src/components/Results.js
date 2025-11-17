import React from 'react';
import './Results.css';

function Results({ data }) {
  if (!data) return null;

  return (
    <div className="results">
      <label className="results-label">📊 Kết Quả</label>
      <div className="results-content">
        <div className="results-section">
          <div className="results-divider"></div>
          <h3 className="results-title">📊 KẾT QUẢ LỌC ẢNH</h3>
          <div className="results-divider"></div>
        </div>

        <div className="results-stats">
          <div className="stat-item">📁 Tổng số ảnh tìm thấy: {data.totalFound}</div>
          <div className="stat-item">✅ Số ảnh đã copy: {data.totalCopied}</div>
          <div className="stat-item">⏭️ Số ảnh bỏ qua: {data.skipped.length}</div>
          <div className="stat-item">❌ Số lỗi: {data.errors.length}</div>
        </div>

        {data.copied.length > 0 && (
          <div className="results-section">
            <div className="results-divider"></div>
            <h3 className="results-title">✅ ẢNH ĐÃ COPY:</h3>
            <div className="results-divider"></div>
            <div className="results-list">
              {data.copied.slice(0, 50).map((item, index) => (
                <div key={index} className="results-item">
                  {index + 1}. {item.name}
                </div>
              ))}
              {data.copied.length > 50 && (
                <div className="results-more">
                  ... và {data.copied.length - 50} ảnh khác
                </div>
              )}
            </div>
          </div>
        )}

        {data.referenceMatched && Object.keys(data.referenceMatched).length > 0 && (
          <div className="results-section">
            <div className="results-divider"></div>
            <h3 className="results-title">📋 FILE TRONG NOTE ĐÃ ĐƯỢC COPY:</h3>
            <div className="results-divider"></div>
            <div className="results-list">
              {Object.entries(data.referenceMatched).map(([refName, matchedFiles]) => {
                if (matchedFiles.length === 0) return null;
                return (
                  <div key={refName} className="results-reference">
                    <div className="results-reference-name">✅ {refName}:</div>
                    {matchedFiles.slice(0, 5).map((file, idx) => (
                      <div key={idx} className="results-reference-file">
                        → {file}
                      </div>
                    ))}
                    {matchedFiles.length > 5 && (
                      <div className="results-reference-more">
                        ... và {matchedFiles.length - 5} file khác
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {data.referenceNotFound && data.referenceNotFound.length > 0 && (
          <div className="results-section">
            <div className="results-divider"></div>
            <h3 className="results-title">⚠️ FILE TRONG NOTE KHÔNG TÌM THẤY:</h3>
            <div className="results-divider"></div>
            <div className="results-list">
              {data.referenceNotFound.slice(0, 20).map((refName, index) => (
                <div key={index} className="results-item">
                  {index + 1}. {refName}
                </div>
              ))}
              {data.referenceNotFound.length > 20 && (
                <div className="results-more">
                  ... và {data.referenceNotFound.length - 20} file khác không tìm thấy
                </div>
              )}
            </div>
          </div>
        )}

        {data.errors.length > 0 && (
          <div className="results-section">
            <div className="results-divider"></div>
            <h3 className="results-title">❌ LỖI:</h3>
            <div className="results-divider"></div>
            <div className="results-list">
              {data.errors.map((error, index) => (
                <div key={index} className="results-error">
                  ⚠️ {error}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Results;

