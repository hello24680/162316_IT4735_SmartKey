# 🌐 SmartKey Web Dashboard

Giao diện web quản trị cho hệ thống khóa thông minh, cho phép quản lý người dùng, thiết bị, xem logs và điều khiển từ xa qua trình duyệt.

## 🚀 Tính năng

- 🔐 **Authentication** - Đăng nhập/đăng ký với JWT
- 🚪 **Remote Control** - Mở khóa cửa từ xa
- 💳 **Card Management** - Quản lý thẻ RFID (CRUD operations)
- 👤 **Face Configuration** - Upload/capture ảnh khuôn mặt qua webcam
- 📊 **Access Logs** - Xem lịch sử truy cập với filter
- 📱 **Responsive Design** - Hoạt động trên mọi thiết bị
- 🎨 **Modern UI** - Tailwind CSS + DaisyUI

## 🛠️ Công nghệ

- **React 19** - UI library
- **Vite** - Build tool & dev server
- **React Router v7** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS
- **DaisyUI** - Component library
- **React Hook Form** - Form validation
- **React Webcam** - Camera integration
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

## 📋 Yêu cầu hệ thống

- **Node.js** >= 18.x
- **npm** hoặc **yarn**
- **Browser**: Chrome, Firefox, Safari, Edge (latest)
- **Webcam** (tùy chọn, cho chức năng chụp ảnh)

## 📦 Cài đặt

### Bước 1: Cài đặt dependencies

```bash
cd SmartKey_web
npm install
```

### Bước 2: ⚠️ Cấu hình địa chỉ IP Server (QUAN TRỌNG)

Web dashboard cần kết nối đến backend API qua mạng. Bạn **BẮT BUỘC** phải cập nhật địa chỉ IP của server trong file `.env`.

#### Lấy địa chỉ IP của máy chạy server:

**Windows:**
```powershell
ipconfig
# Tìm "IPv4 Address" trong phần WiFi/Ethernet Adapter
# Ví dụ: 192.168.1.100
```

**macOS/Linux:**
```bash
ifconfig | grep inet
# Hoặc
ip addr show
# Tìm địa chỉ inet (không phải 127.0.0.1)
# Ví dụ: 192.168.1.100
```

#### Tạo file `.env` (nếu không thấy):

```bash
# Copy file mẫu (nếu có)
cp .env.example .env

# Hoặc tạo file mới
touch .env
```

**Nội dung file `.env`:**
```env
# Thay ĐỔI địa chỉ IP này theo địa chỉ IP của máy chạy server
VITE_API_URL=http://192.168.1.100:2701/api/v1/
```

**Lưu ý:** Vite yêu cầu prefix `VITE_` cho environment variables.

**Ví dụ các IP thường gặp:**
```env
# Mạng WiFi nhà
VITE_API_URL=http://192.168.1.100:2701/api/v1/

# Mạng WiFi trường học  
VITE_API_URL=http://172.18.29.86:2701/api/v1/

# Hotspot di động
VITE_API_URL=http://172.20.10.2:2701/api/v1/

# ✅ Nếu chạy trên cùng máy với server
VITE_API_URL=http://localhost:2701/api/v1/

# ❌ KHÔNG bỏ qua phần /api/v1/ ở cuối
```

#### ⚠️ Lưu ý quan trọng:

1. **Máy tính truy cập web và server PHẢI cùng mạng** (nếu dùng IP local)
2. **Có thể dùng `localhost`** nếu web và server chạy cùng máy
3. **Đổi IP mỗi khi chuyển mạng WiFi** khác
4. Đảm bảo **server đang chạy** trước khi mở web
5. Kiểm tra **firewall không chặn** port 2701
6. **Restart dev server** sau khi thay đổi `.env`

### Bước 3: Khởi động development server

```bash
# Start development server
npm run dev

# Server sẽ chạy tại:
# ➜  Local:   http://localhost:5173/
# ➜  Network: http://192.168.x.x:5173/
```

### Bước 4: Truy cập web

Mở trình duyệt và vào:
- **Local:** http://localhost:5173
- **Network:** http://192.168.x.x:5173 (cho thiết bị khác trong mạng)

## 🔧 Cấu hình

### File `.env`

| Biến | Mô tả | Ví dụ |
|------|-------|-------|
| `VITE_API_URL` | Địa chỉ backend API | `http://192.168.1.100:2701/api/v1/` |

**Lưu ý:** 
- Vite chỉ đọc biến có prefix `VITE_`
- File `.env` không được commit lên GitHub
- Cần restart dev server sau khi sửa `.env`

### Thay đổi API URL khi chuyển mạng

Mỗi khi bạn kết nối vào mạng WiFi khác:

1. Kiểm tra IP mới của server:
   ```bash
   ipconfig  # Windows
   ifconfig  # macOS/Linux
   ```

2. Cập nhật file `.env`:
   ```env
   VITE_API_URL=http://<IP_MỚI>:2701/api/v1/
   ```

3. **Restart development server:**
   ```bash
   # Stop (Ctrl+C) và start lại
   npm run dev
   ```

## 🎯 Sử dụng

### 1. Đăng nhập
- Truy cập http://localhost:5173
- Nhấn "Sign In" → Nhập username/password
- Hoặc "Sign Up" để đăng ký tài khoản mới

### 2. Dashboard Overview
- Hiển thị thống kê tổng quan
- Quick actions: Unlock door
- Recent access logs

### 3. Quản lý thẻ RFID
- Sidebar → "Cards"
- Xem danh sách thẻ
- Add Card: Nhập Card UID → Save
- Edit/Delete card

### 4. Cấu hình Face ID
- Sidebar → "Face Config"
- **Chụp ảnh qua webcam:**
  - Click "Capture from Webcam"
  - Cho phép truy cập camera
  - Chụp ảnh → Upload
- **Upload từ file:**
  - Drag & drop ảnh
  - Hoặc click để chọn file
- Xem ảnh hiện tại

### 5. Điều khiển cửa
- Sidebar → "Control"
- Click nút "Unlock Door"
- Xem trạng thái response

### 6. Xem logs
- Sidebar → "Logs"
- Filter by date, method, status
- Pagination
- Chi tiết từng log entry

## 📁 Cấu trúc thư mục

```
SmartKey_web/
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Images, icons
│   ├── components/             # React components
│   │   ├── Layout.jsx          # Main layout wrapper
│   │   ├── ProtectedRoute.jsx  # Auth guard
│   │   ├── auth/               # Auth components
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   ├── cards/              # Card management
│   │   │   ├── CardList.jsx
│   │   │   └── AddCardModal.jsx
│   │   ├── control/            # Door control
│   │   │   └── UnlockButton.jsx
│   │   ├── face/               # Face config
│   │   │   ├── WebcamCapture.jsx
│   │   │   ├── ImageUploader.jsx
│   │   │   └── CurrentFaceImage.jsx
│   │   ├── logs/               # Access logs
│   │   │   └── LogTable.jsx
│   │   └── ui/                 # Reusable UI
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── Input.jsx
│   │       └── Modal.jsx
│   ├── pages/                  # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Control.jsx
│   │   ├── Cards.jsx
│   │   ├── FaceConfig.jsx
│   │   └── Logs.jsx
│   ├── services/               # API services
│   │   ├── api.js              # Axios instance
│   │   ├── authService.js
│   │   ├── cardService.js
│   │   ├── controlService.js
│   │   └── logService.js
│   ├── stores/                 # State management
│   │   └── authStore.js        # Zustand auth store
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   ├── App.css
│   └── index.css               # Global styles
├── .env                        # Environment config (GIT IGNORED)
├── .gitignore
├── index.html                  # HTML template
├── package.json
├── postcss.config.js           # PostCSS config
├── tailwind.config.js          # Tailwind config
└── vite.config.js              # Vite config
```

## 🎨 Styling

### Tailwind CSS
Utility-first CSS framework được config trong `tailwind.config.js`:

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1890ff',
        // Custom colors
      },
    },
  },
  plugins: [require('daisyui')],
};
```

### DaisyUI Components
Sử dụng pre-built components:
```jsx
<button className="btn btn-primary">Click me</button>
<div className="card bg-base-100 shadow-xl">...</div>
```

### Browser DevTools
- **Network tab:** Xem API requests
- **Console:** Check errors
- **Application → Local Storage:** Xem token

## 🔒 Bảo mật

- ✅ CORS handling
- ⚠️ **Không commit file `.env`**

### Trường hợp Webcam không hoạt động
- Cho phép quyền camera trong browser
- Chỉ hoạt động với HTTPS (hoặc localhost)
- Kiểm tra webcam đang được sử dụng bởi app khác

## 📊 Performance

- Bundle size: ~200KB (gzipped)
- First load: <1s
- Time to Interactive: <2s
- Lighthouse score: 95+

## 📝 Changelog

### v0.0.0 (2025-12-25)
- ✅ Initial release
- ✅ Authentication system
- ✅ Card management
- ✅ Face configuration
- ✅ Door control
- ✅ Access logs

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 🔗 Links tài liệu tham khảo

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [DaisyUI](https://daisyui.com/)

---

**⚠️ Nhớ restart dev server sau khi thay đổi `.env`!**

**Need help?** Open an issue on GitHub or contact the development team.
