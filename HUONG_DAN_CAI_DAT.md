# Hướng Dẫn Cài Đặt Node.js và Chạy Tool

## Bước 1: Cài đặt Node.js

Node.js chưa được cài đặt trên máy của bạn. Hãy làm theo các bước sau:

### Cách 1: Tải từ trang chủ (Khuyến nghị)

1. Truy cập: https://nodejs.org/
2. Tải phiên bản **LTS** (Long Term Support) - khuyến nghị
3. Chạy file cài đặt `.msi` đã tải về
4. Làm theo hướng dẫn cài đặt (giữ nguyên các tùy chọn mặc định)
5. **Quan trọng**: Đảm bảo chọn "Add to PATH" trong quá trình cài đặt

### Cách 2: Sử dụng Chocolatey (nếu đã cài)

```powershell
choco install nodejs-lts
```

### Cách 3: Sử dụng winget (Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

## Bước 2: Kiểm tra cài đặt

Sau khi cài đặt xong, **đóng và mở lại** PowerShell/Command Prompt, sau đó chạy:

```powershell
node --version
npm --version
```

Nếu hiển thị số phiên bản (ví dụ: `v18.17.0` và `9.6.7`), nghĩa là đã cài đặt thành công!

## Bước 3: Cài đặt dependencies cho Tool

Mở PowerShell/Command Prompt trong thư mục `tool-loc-anh-nodejs` và chạy:

```powershell
cd tool-loc-anh-nodejs
npm install
```

Quá trình này sẽ mất vài phút để tải về các thư viện cần thiết.

## Bước 4: Chạy ứng dụng

### Chế độ Development (có hot reload):
```powershell
npm run dev
```

### Chế độ Production:
```powershell
npm run build
npm start
```

## Lưu ý quan trọng

- **Phải đóng và mở lại** PowerShell/Command Prompt sau khi cài Node.js để PATH được cập nhật
- Nếu vẫn không nhận diện `npm`, thử khởi động lại máy tính
- Đảm bảo bạn đang ở đúng thư mục `tool-loc-anh-nodejs` khi chạy lệnh

## Gặp vấn đề?

Nếu vẫn gặp lỗi sau khi cài đặt Node.js:

1. Kiểm tra PATH: Mở PowerShell và chạy:
   ```powershell
   $env:PATH
   ```
   Xem có đường dẫn đến Node.js không (thường là `C:\Program Files\nodejs\`)

2. Thêm Node.js vào PATH thủ công nếu cần:
   - Mở "Environment Variables" trong Windows
   - Thêm `C:\Program Files\nodejs\` vào PATH

3. Khởi động lại máy tính

## Link tải Node.js trực tiếp

- Windows 64-bit: https://nodejs.org/dist/v20.10.0/node-v20.10.0-x64.msi
- Windows 32-bit: https://nodejs.org/dist/v20.10.0/node-v20.10.0-x86.msi

(Lưu ý: Link trên có thể thay đổi, nên vào https://nodejs.org/ để tải phiên bản mới nhất)

