# Tool Lọc Ảnh - Phiên Bản Node.js

## ⚠️ QUAN TRỌNG: Cần cài đặt Node.js trước!

Tool này được xây dựng bằng **Node.js + Electron + React**, vì vậy bạn **PHẢI** cài đặt Node.js trước khi sử dụng.

### Nếu bạn chưa có Node.js:

1. **Đọc file `HUONG_DAN_CAI_DAT.md`** để biết cách cài đặt chi tiết
2. Hoặc chạy file `CAI_DAT_NODEJS.bat` để xem hướng dẫn
3. Tải Node.js từ: https://nodejs.org/ (chọn phiên bản LTS)

### Sau khi cài đặt Node.js:

1. **Đóng và mở lại** PowerShell/Command Prompt
2. Kiểm tra: `node --version` và `npm --version`
3. Vào thư mục `tool-loc-anh-nodejs`
4. Chạy: `npm install`
5. Chạy: `npm run dev`

## So sánh với phiên bản Python

| Tính năng | Python (Tkinter) | Node.js (Electron + React) |
|-----------|------------------|----------------------------|
| Giao diện | Cơ bản | Hiện đại, đẹp hơn |
| Cài đặt | Chỉ cần Python | Cần Node.js + npm install |
| Hiệu năng | Tốt | Tốt, xử lý bất đồng bộ |
| Build .exe | PyInstaller | electron-builder |
| Cross-platform | Windows | Windows, macOS, Linux |

## Ưu điểm phiên bản Node.js

✅ Giao diện đẹp và hiện đại hơn  
✅ Xử lý bất đồng bộ, không làm đơ UI  
✅ Dễ tùy biến và mở rộng  
✅ Có thể build cho nhiều nền tảng  

## Nhược điểm

❌ Cần cài đặt Node.js (khoảng 100MB)  
❌ Cần chạy `npm install` lần đầu (tải về ~200MB dependencies)  
❌ File .exe build ra sẽ lớn hơn (~150MB)  

## Khuyến nghị

- Nếu bạn đã quen với Python và muốn tool đơn giản, dùng phiên bản Python
- Nếu bạn muốn giao diện đẹp hơn và có Node.js sẵn, dùng phiên bản Node.js

