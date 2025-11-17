import React from 'react';
import './StartButton.css';

function StartButton({ onClick, disabled }) {
  return (
    <button
      className="start-button"
      onClick={onClick}
      disabled={disabled}
    >
      🚀 BẮT ĐẦU LỌC ẢNH
    </button>
  );
}

export default StartButton;

