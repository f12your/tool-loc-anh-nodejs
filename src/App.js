import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import InfoBox from './components/InfoBox';
import FolderSelector from './components/FolderSelector';
import FileSelector from './components/FileSelector';
import ReferenceList from './components/ReferenceList';
import ExtensionSelector from './components/ExtensionSelector';
import ModeSelector from './components/ModeSelector';
import StartButton from './components/StartButton';
import ProgressBar from './components/ProgressBar';
import Results from './components/Results';
import Footer from './components/Footer';
import { filterImages } from './utils/imageFilter';

const IMAGE_EXTENSIONS = {
  'Phổ biến': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.tif'],
  'Hiện đại': ['.webp', '.svg', '.ico', '.heic', '.heif'],
  'RAW': ['.raw', '.cr2', '.cr3', '.nef', '.orf', '.sr2', '.sr3', '.dng', '.arw', '.rw2', '.raf', '.pef', '.x3f', '.3fr', '.mef', '.mos', '.erf', '.fff', '.dcr'],
  'Khác': ['.psd', '.ai', '.eps', '.tga', '.pcx', '.bpg', '.jxr', '.hdp', '.wdp']
};

function App() {
  const [sourceFolder, setSourceFolder] = useState('');
  const [targetFolder, setTargetFolder] = useState('');
  const [referenceFile, setReferenceFile] = useState('');
  const [referenceFiles, setReferenceFiles] = useState([]);
  const [selectedExtensions, setSelectedExtensions] = useState(() => {
    const allExts = Object.values(IMAGE_EXTENSIONS).flat();
    return allExts.reduce((acc, ext) => {
      acc[ext] = true;
      return acc;
    }, {});
  });
  const [copyMode, setCopyMode] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const handleLoadReference = async () => {
    if (!referenceFile) {
      alert('Vui lòng chọn file note tham chiếu trước!');
      return;
    }

    try {
      const result = await window.electronAPI.readFile(referenceFile);
      if (!result.success) {
        alert(`Lỗi khi đọc file: ${result.error}`);
        return;
      }

      const lines = result.content.split('\n');
      const files = [];
      
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed) {
          const fileNames = trimmed.split(',').map(name => name.trim());
          for (let fileName of fileNames) {
            fileName = fileName.trim('.,;:!?()[]{}"\'-_');
            if (fileName) {
              files.push(fileName.toLowerCase());
            }
          }
        }
      }

      setReferenceFiles(files);
      alert(`Đã tải ${files.length} tên file tham chiếu!`);
    } catch (error) {
      alert(`Lỗi: ${error.message}`);
    }
  };

  const handleStartFiltering = async () => {
    if (!sourceFolder) {
      alert('Bước 1: Vui lòng chọn folder có ảnh cần lọc!');
      return;
    }

    if (!targetFolder) {
      alert('Bước 2: Vui lòng chọn folder chứa ảnh đã lọc!');
      return;
    }

    if (!referenceFiles.length && !referenceFile) {
      alert('Bước 3: Vui lòng chọn file note chứa tên file cần lọc và nhấn "Tải Danh Sách"!');
      return;
    }

    const selectedExts = Object.keys(selectedExtensions).filter(ext => selectedExtensions[ext]);
    if (selectedExts.length === 0) {
      alert('Vui lòng chọn ít nhất một đuôi file để lọc!');
      return;
    }

    setIsProcessing(true);
    setResults(null);

    try {
      let refNames = referenceFiles;
      if (!refNames.length && referenceFile) {
        const result = await window.electronAPI.readFile(referenceFile);
        if (result.success) {
          const lines = result.content.split('\n');
          refNames = [];
          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed) {
              const fileNames = trimmed.split(',').map(name => name.trim());
              for (let fileName of fileNames) {
                fileName = fileName.trim('.,;:!?()[]{}"\'-_');
                if (fileName) {
                  refNames.push(fileName.toLowerCase());
                }
              }
            }
          }
        }
      }

      const filterResults = await filterImages(
        sourceFolder,
        targetFolder,
        refNames,
        copyMode,
        selectedExts
      );

      setResults(filterResults);
    } catch (error) {
      alert(`Lỗi khi lọc ảnh: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <InfoBox />
        
        <FolderSelector
          title="1️⃣ 📁 Folder Có Ảnh Cần Lọc"
          value={sourceFolder}
          onChange={setSourceFolder}
        />
        
        <FolderSelector
          title="2️⃣ 📂 Folder Chứa Ảnh Đã Lọc"
          value={targetFolder}
          onChange={setTargetFolder}
        />
        
        <FileSelector
          value={referenceFile}
          onChange={setReferenceFile}
          onLoad={handleLoadReference}
        />
        
        <ReferenceList files={referenceFiles} />
        
        <ExtensionSelector
          extensions={IMAGE_EXTENSIONS}
          selected={selectedExtensions}
          onChange={setSelectedExtensions}
        />
        
        <ModeSelector
          value={copyMode}
          onChange={setCopyMode}
        />
        
        <StartButton
          onClick={handleStartFiltering}
          disabled={isProcessing}
        />
        
        <ProgressBar visible={isProcessing} />
        
        <Results data={results} />
      </div>
      <Footer />
    </div>
  );
}

export default App;

