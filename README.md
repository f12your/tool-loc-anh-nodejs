# Tool Lọc Ảnh - Image Filter Tool (Node.js Version)

Ứng dụng desktop được xây dựng bằng Electron + React để lọc và sao chép ảnh từ một folder sang folder khác dựa trên tên file đã có sẵn. Hỗ trợ tất cả các định dạng ảnh phổ biến với giao diện đẹp và hiện đại.

## ✨ Tính năng

- ✅ **Giao diện đẹp**: Được xây dựng bằng React với UI/UX hiện đại
- ✅ **Ứng dụng Desktop**: Chạy trên Windows, macOS, Linux với Electron
- ✅ **Lọc ảnh thông minh**: Dựa trên tên file trong file note
- ✅ **Chuẩn hóa tên file tự động**: Tự động loại bỏ dấu, ký tự đặc biệt để so sánh chuẩn
- ✅ **Hỗ trợ đầy đủ định dạng**: JPG, PNG, GIF, BMP, WEBP, RAW, HEIC, PSD, AI, EPS và nhiều hơn nữa
- ✅ **Hai chế độ lọc**:
  - Copy nếu tên file **KHỚP** với danh sách tham chiếu
  - Copy nếu tên file **KHÔNG khớp** với danh sách tham chiếu
- ✅ **Xử lý đa luồng**: Không làm đơ giao diện khi xử lý
- ✅ **Hiển thị kết quả chi tiết**: Thống kê và danh sách file đã xử lý

## 📋 Yêu cầu

- Node.js 16.x trở lên
- npm hoặc yarn

## 🚀 Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

## 💻 Chạy ứng dụng

### Chế độ Development:
```bash
npm run dev
```

Lệnh này sẽ:
- Khởi động React development server (http://localhost:3000)
- Mở Electron app tự động

### Chế độ Production:
```bash
npm run build
npm start
```

## 📦 Build thành file .exe (Windows)

```bash
npm run build:electron
```

File .exe sẽ được tạo trong thư mục `dist/`

## 📖 Hướng dẫn sử dụng

**Bước 1**: Chọn **Folder Có Ảnh Cần Lọc** - Folder chứa tất cả ảnh cần lọc

**Bước 2**: Chọn **Folder Chứa Ảnh Đã Lọc** - Folder để lưu các ảnh đã lọc

**Bước 3**: Chọn **File Note Chứa Tên File Cần Lọc** - File text (.txt) chứa danh sách tên file

**Bước 4**: Nhấn **"Tải Danh Sách"** - Để xem danh sách tên file đã đọc và chuẩn hóa

**Bước 5**: Chọn đuôi file muốn lọc (JPG, PNG, GIF, v.v.)

**Bước 6**: Chọn chế độ lọc:
   - ✅ Copy nếu KHỚP tên file
   - ❌ Copy nếu KHÔNG khớp tên file

**Bước 7**: Nhấn **"BẮT ĐẦU LỌC ẢNH"** - Để bắt đầu quá trình lọc

### Định dạng File Note:
File note là file text (.txt) chứa danh sách tên file, mỗi dòng một tên file hoặc nhiều tên file cách nhau bởi dấu phẩy. Ví dụ:
```
anh-dep-1.jpg
ảnh đẹp 2.png
hinh-anh-3.jpg, hình ảnh 4.JPG
```

Tool sẽ tự động:
- Loại bỏ dấu tiếng Việt (ảnh → anh)
- Loại bỏ ký tự đặc biệt (.,;:!?()[]{}"'_-)
- Chuyển về chữ thường
- So sánh chuẩn để tìm ảnh khớp

## 🎨 Định dạng ảnh được hỗ trợ

- **Phổ biến**: JPG, JPEG, PNG, GIF, BMP, TIFF, TIF
- **Hiện đại**: WEBP, SVG, ICO, HEIC, HEIF
- **Raw**: CR2, CR3, NEF, ORF, SR2, SR3, DNG, ARW, RW2, RAF, PEF, X3F, 3FR, MEF, MOS, ERF, FFF, DCR, RAW
- **Khác**: PSD, AI, EPS, TGA, PCX, BPG, JXR, HDP, WDP

## 🏗️ Cấu trúc dự án

```
tool-loc-anh-nodejs/
├── main.js              # Electron main process
├── preload.js           # Electron preload script
├── package.json         # Dependencies và scripts
├── public/              # Static files
│   └── index.html
├── src/                 # React source code
│   ├── index.js        # React entry point
│   ├── App.js          # Main App component
│   ├── components/     # React components
│   │   ├── Header.js
│   │   ├── InfoBox.js
│   │   ├── FolderSelector.js
│   │   ├── FileSelector.js
│   │   ├── ReferenceList.js
│   │   ├── ExtensionSelector.js
│   │   ├── ModeSelector.js
│   │   ├── StartButton.js
│   │   ├── ProgressBar.js
│   │   ├── Results.js
│   │   └── Footer.js
│   └── utils/          # Utility functions
│       ├── normalize.js
│       └── imageFilter.js
└── README.md
```

## 🔧 Tính năng kỹ thuật

- ✅ Đọc tất cả file ảnh trong folder và subfolder
- ✅ Đọc danh sách tên file từ file note (text file)
- ✅ **Chuẩn hóa tên file tự động**: Loại bỏ dấu, ký tự đặc biệt để so sánh chuẩn
- ✅ So sánh tên file không phân biệt hoa thường
- ✅ Tự động tạo target folder nếu chưa tồn tại
- ✅ Tự động đổi tên nếu file đích đã tồn tại (thêm số)
- ✅ Xử lý bất đồng bộ, không làm đơ giao diện
- ✅ Hiển thị thống kê và kết quả chi tiết

## 📝 Lưu ý

- Tool sẽ tự động tạo target folder nếu chưa tồn tại
- Nếu file đích đã tồn tại, tool sẽ tự động thêm số vào tên file (ví dụ: `image_1.jpg`)
- Tool đọc tất cả file ảnh trong source folder (bao gồm cả subfolder)
- **Chuẩn hóa tên file**: Tool tự động loại bỏ dấu tiếng Việt và ký tự đặc biệt để so sánh
  - Ví dụ: "ảnh đẹp 2.png" sẽ được chuẩn hóa thành "anh dep 2" để so sánh
  - "hình-ảnh_3.jpg" → "hinh anh 3"
- So sánh tên file không phân biệt hoa thường
- Tool hoạt động offline, không cần kết nối internet

## 👨‍💻 Tác giả

Created by FarmAll

## 📄 License

MIT

