# 📱 SmartKey - Mobile App

Ứng dụng di động React Native cho hệ thống khóa thông minh, cho phép người dùng điều khiển cửa từ xa, quản lý thẻ RFID, cập nhật khuôn mặt và xem lịch sử truy cập.

## 🚀 Tính năng

- 🔐 **Đăng nhập/Đăng ký** - Xác thực người dùng
- 🚪 **Điều khiển cửa** - Mở khóa từ xa với một chạm
- 💳 **Quản lý thẻ RFID** - Thêm, sửa, xóa Card ID
- 👤 **Cập nhật Face ID** - Chụp/upload ảnh khuôn mặt
- 📊 **Lịch sử truy cập** - Xem access logs chi tiết
- 🔔 **Thông báo real-time** - Cập nhật trạng thái thiết bị

## 🛠️ Công nghệ

- **React Native** - Cross-platform mobile framework
- **Expo** - Development toolchain (SDK 52)
- **React Navigation** - Navigation library
- **Ant Design Mobile** - UI component library
- **Axios** - HTTP client
- **AsyncStorage** - Local storage
- **Expo Image Picker** - Camera & gallery access

## 📋 Yêu cầu hệ thống

### Development
- **Node.js** >= 18.x
- **npm** hoặc **yarn**
- **Expo CLI** (cài tự động)
- **Expo Go App** (trên điện thoại)

### Thiết bị
- **iOS**: iPhone 13 trở lên, iOS 14+
- **Android**: Android 10+ (API level 29+)
- **WiFi**: Cùng mạng với server

## 📦 Cài đặt

### Bước 1: Cài đặt dependencies

```bash
cd SmartKey
npm install
```

### Bước 2: ⚠️ Cấu hình địa chỉ IP Server (QUAN TRỌNG)

Ứng dụng cần kết nối đến server backend qua WiFi. Bạn **BẮT BUỘC** phải cập nhật địa chỉ IP của server trong file `.env`.

#### Lấy địa chỉ IP của máy chạy server:

**Windows:**
```powershell
ipconfig
# Tìm "IPv4 Address" trong phần WiFi Adapter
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

#### Tạo file `.env`:

```bash
# Copy file mẫu (nếu có)
cp .env.example .env

# Hoặc tạo file mới
touch .env
```

**Nội dung file `.env`:**
```env
# Thay ĐỔI địa chỉ IP này theo địa chỉ IP của máy chạy server
API_URL="http://192.168.1.100:2701/api/v1/"
```

**Ví dụ các IP thường gặp:**
```env
# Mạng WiFi nhà
API_URL="http://192.168.1.100:2701/api/v1/"

# Mạng WiFi trường học
API_URL="http://172.18.29.86:2701/api/v1/"

# Hotspot di động
API_URL="http://172.20.10.2:2701/api/v1/"

# ❌ KHÔNG dùng localhost (sẽ không hoạt động)
# API_URL="http://localhost:2701/api/v1/"
```

#### ⚠️ Lưu ý quan trọng:

1. **Điện thoại và máy tính PHẢI cùng mạng WiFi**
2. **Không dùng `localhost` hoặc `127.0.0.1`** - chỉ hoạt động trên máy tính
3. **Đổi IP mỗi khi chuyển mạng WiFi** khác
4. Đảm bảo **server đang chạy** trước khi mở app
5. Kiểm tra **firewall không chặn** port 2701

### Bước 3: Khởi động ứng dụng

```bash
# Start Expo development server
npm start

# Hoặc với options
npx expo start

# Chạy trên Android emulator
npm run android

# Chạy trên iOS simulator (chỉ macOS)
npm run ios

# Chạy trên web browser
npm run web
```

### Bước 4: Chạy trên điện thoại

1. **Cài đặt Expo Go:**
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Kết nối:**
   - Mở Expo Go app
   - Quét QR code từ terminal/browser
   - Hoặc nhập URL thủ công: `exp://192.168.x.x:8081`

3. **Đảm bảo cùng WiFi:**
   - Điện thoại và máy tính phải cùng mạng WiFi
   - Tắt VPN nếu có

## 🔧 Cấu hình

### File `.env`

| Biến | Mô tả | Ví dụ |
|------|-------|-------|
| `API_URL` | Địa chỉ backend API | `http://192.168.1.100:2701/api/v1/` |

**Lưu ý:** File `.env` không được commit lên GitHub để bảo mật.

### Thay đổi API URL khi chuyển mạng

Mỗi khi bạn kết nối vào mạng WiFi khác:

1. Kiểm tra IP mới của server:
   ```bash
   ipconfig  # Windows
   ifconfig  # macOS/Linux
   ```

2. Cập nhật file `.env`:
   ```env
   API_URL="http://<IP_MỚI>:2701/api/v1/"
   ```

3. Reload app:
   - Trong Expo Go: Shake điện thoại → "Reload"
   - Hoặc nhấn `r` trong terminal

## 📱 Sử dụng

### 1. Đăng nhập
- Mở app → Màn hình Sign In
- Nhập username và password
- Hoặc chọn "Sign Up" để đăng ký mới

### 2. Điều khiển cửa
- Từ Home screen → "Door Manager"
- Nhấn nút "Unlock" để mở cửa
- Xem trạng thái cửa hiện tại

### 3. Quản lý thẻ RFID
- Home → "Change Card ID"
- Xem danh sách thẻ hiện có
- Thêm thẻ mới với Card UID
- Xóa hoặc chỉnh sửa thẻ

### 4. Cập nhật Face ID
- Home → "Change Face ID"
- Chọn "Take Photo" (chụp ảnh) hoặc "Choose from Gallery"
- Upload ảnh lên server
- Xem ảnh hiện tại đã lưu

### 5. Xem lịch sử
- Home → "Access Log"
- Xem danh sách các lần truy cập
- Chi tiết: thời gian, phương thức, trạng thái

## 📁 Cấu trúc thư mục

```
SmartKey/
├── assets/                     # Images, fonts
│   └── images/
├── src/
│   ├── components/             # Reusable components
│   │   ├── CustomButton/
│   │   │   ├── CustomButton.js
│   │   │   └── index.js
│   │   └── CustomInput/
│   │       ├── CustomInput.js
│   │       └── index.js
│   ├── screens/                # Screen components
│   │   ├── HomeScreen/
│   │   ├── SignInScreen/
│   │   ├── SignUpScreen/
│   │   ├── DoorManagerScreen/
│   │   ├── ChangeCardIdScreen/
│   │   ├── ChangeFaceIdScreen/
│   │   └── AccessLogScreen/
│   └── utils/                  # Utilities
│       ├── Api.js              # API configuration
│       └── AsyncStorage.js     # Storage helper
├── App.js                      # Root component
├── index.js                    # Entry point
├── package.json
├── .env                        # Environment config (GIT IGNORED)
└── .gitignore
```

## 🔍 Chi tiết Components

### Screens

#### HomeScreen
- Dashboard chính
- Navigation đến các chức năng

#### SignInScreen / SignUpScreen
- Xác thực người dùng
- Form validation
- Token storage

#### DoorManagerScreen
- Điều khiển mở/khóa cửa
- Hiển thị trạng thái real-time

#### ChangeCardIdScreen
- CRUD operations cho Card ID
- List view với search/filter

#### ChangeFaceIdScreen
- Camera integration
- Image upload
- Preview current face image

#### AccessLogScreen
- Pagination list
- Filter by date/method
- Detail view

### Utils

#### Api.js
```javascript
// Axios instance với base URL từ .env
import axios from 'axios';
import { API_URL } from '@env';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});
```

#### AsyncStorage.js
```javascript
// Helper functions cho local storage
- saveToken(token)
- getToken()
- removeToken()
- saveUser(user)
- getUser()
```

## 🎨 UI/UX

### Theme
- Primary color: Blue (#1890ff)
- Success: Green (#52c41a)
- Error: Red (#ff4d4f)
- Warning: Orange (#faad14)

### Fonts
- System default fonts
- Icon: Vector Icons

### Layout
- Safe Area handling
- Responsive design
- Dark mode ready (coming soon)

## 📊 Performance

- App size: ~50MB
- Startup time: <2s
- API response: <500ms
- Image upload: ~1-3s (depends on size)

## 🔒 Bảo mật
⚠️ **Không commit file `.env`**

## 📝 Changelog

### v1.0.0 (2025-12-25)
- ✅ Initial release
- ✅ Basic authentication
- ✅ Door control
- ✅ Card management
- ✅ Face ID update
- ✅ Access logs

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 🔗 Links tài liệu tham khảo

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Ant Design Mobile](https://rn.mobile.ant.design/)

---

**⚠️ Nhớ cập nhật địa chỉ IP trong `.env` mỗi khi đổi mạng WiFi!**

**Need help?** Open an issue on GitHub or contact the development team.
