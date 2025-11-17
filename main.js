const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const fsSync = require('fs');

// Cấu hình cache để tránh lỗi Access Denied
// Phải set trước khi app ready
if (!app.isPackaged) {
  // Đặt userData vào thư mục app khi chạy development
  const userDataPath = path.join(__dirname, 'userData');
  try {
    if (!fsSync.existsSync(userDataPath)) {
      fsSync.mkdirSync(userDataPath, { recursive: true });
    }
    app.setPath('userData', userDataPath);
  } catch (error) {
    // Nếu không thể tạo userData, dùng mặc định
    console.warn('Cannot set custom userData path:', error.message);
  }
}

// Tắt GPU hoàn toàn để tránh lỗi GPU process và giật
app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('disable-gpu-sandbox');
app.commandLine.appendSwitch('disable-software-rasterizer');
app.commandLine.appendSwitch('disable-gpu-disk-cache');
app.commandLine.appendSwitch('disable-2d-canvas-image-chromium');
app.commandLine.appendSwitch('disable-accelerated-2d-canvas');
app.commandLine.appendSwitch('ignore-certificate-errors');
app.disableHardwareAcceleration(); // Tắt hardware acceleration

// Suppress cache và GPU errors - không hiển thị lỗi trong console
const originalConsoleError = console.error;
console.error = (...args) => {
  const message = args.join(' ');
  if (message.includes('cache') || message.includes('Cache') || 
      message.includes('Unable to move the cache') ||
      message.includes('GPU process') || message.includes('gpu_process') ||
      message.includes('GPU state invalid') || message.includes('command_buffer')) {
    // Bỏ qua lỗi cache và GPU
    return;
  }
  originalConsoleError.apply(console, args);
};

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 1000,
    minWidth: 1000,
    minHeight: 850,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    // icon: path.join(__dirname, 'assets', 'icon.png'),
    backgroundColor: '#fafafa',
    frame: true, // Giữ frame Windows native
    titleBarStyle: 'default',
    show: false,
    autoHideMenuBar: true // Ẩn menu bar mặc định
  });

  // Load app - luôn load từ build folder
  const buildPath = path.join(__dirname, 'build', 'index.html');
  
  // Kiểm tra build folder tồn tại
  if (!fsSync.existsSync(buildPath)) {
    dialog.showErrorBox(
      'Lỗi: Build folder không tồn tại',
      'Vui lòng chạy "npm run build" trước khi khởi động ứng dụng.\n\nPlease run "npm run build" before starting the application.'
    );
    app.quit();
    return;
  }

  // Xử lý lỗi khi load page
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('Failed to load:', errorCode, errorDescription, validatedURL);
    if (errorCode !== -3) { // -3 là ERR_ABORTED, có thể bỏ qua
      dialog.showErrorBox(
        'Lỗi khi tải ứng dụng',
        `Không thể tải ứng dụng.\n\nError: ${errorDescription}\nCode: ${errorCode}\nURL: ${validatedURL}`
      );
    }
  });

  // Log khi page load thành công
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Page loaded successfully');
  });

  // Log console messages từ renderer
  mainWindow.webContents.on('console-message', (event, level, message, line, sourceId) => {
    if (level >= 2) { // Chỉ log warning và error
      console.log(`[Renderer ${level}]:`, message);
    }
  });

  // Load file - loadFile tự động xử lý đường dẫn tương đối đúng cách
  mainWindow.loadFile(buildPath).catch((error) => {
    console.error('Load file error:', error);
    dialog.showErrorBox(
      'Lỗi khi tải ứng dụng',
      `Không thể tải file: ${error.message}\n\nCannot load file: ${error.message}`
    );
    app.quit();
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Mở DevTools trong development để debug
  

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory']
  });
  return result.canceled ? null : result.filePaths[0];
});

ipcMain.handle('select-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Text Files', extensions: ['txt'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  return result.canceled ? null : result.filePaths[0];
});

ipcMain.handle('read-file', async (event, filePath) => {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return { success: true, content };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('ensure-dir', async (event, dirPath) => {
  try {
    await fs.mkdir(dirPath, { recursive: true });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('copy-file', async (event, sourcePath, targetPath) => {
  try {
    await fs.copyFile(sourcePath, targetPath);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('file-exists', async (event, filePath) => {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
});

ipcMain.handle('readdir-recursive', async (event, dirPath) => {
  const files = [];
  
  async function scanDir(currentPath, relativePath = '') {
    try {
      const entries = await fs.readdir(currentPath, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(currentPath, entry.name);
        const relPath = path.join(relativePath, entry.name);
        
        if (entry.isDirectory()) {
          await scanDir(fullPath, relPath);
        } else if (entry.isFile()) {
          files.push({
            name: entry.name,
            path: fullPath,
            relativePath: relPath
          });
        }
      }
    } catch (error) {
      console.error(`Error reading directory ${currentPath}:`, error);
    }
  }
  
  await scanDir(dirPath);
  return files;
});

