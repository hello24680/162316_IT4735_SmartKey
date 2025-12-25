# 🔐 SmartKey - IoT Smart Lock System

Hệ thống khóa thông minh IoT với nhận diện khuôn mặt, thẻ RFID và điều khiển từ xa qua ứng dụng di động và web.

## 📋 Mô tả dự án

SmartKey là một hệ thống khóa cửa thông minh hoàn chỉnh bao gồm:
- **Server Backend**: API server xử lý xác thực, nhận diện khuôn mặt, và quản lý thiết bị
- **Mobile App**: Ứng dụng React Native để điều khiển và quản lý từ xa
- **Web Dashboard**: Giao diện web quản trị hệ thống

## 🏗️ Cấu trúc dự án

```
iot_ck/
├── IoT_SmartLock_Server/   # Backend API Server (Node.js + Express + MongoDB)
├── SmartKey/                # Mobile App (React Native)
├── SmartKey_web/            # Web Dashboard (React + Vite)
└── docker-compose.yml       # Docker orchestration
```

## 🚀 Hướng dẫn cài đặt

### 1️⃣ Clone repository

```bash
git clone https://github.com/hello24680/162316_IT4735_SmartKey.git
cd 162316_IT4735_SmartKey
```

### 2️⃣ Setup từng component

Xem hướng dẫn chi tiết tại README của từng folder:

- **[IoT_SmartLock_Server](./IoT_SmartLock_Server/README.md)** - Backend API Server
- **[SmartKey](./SmartKey/README.md)** - Mobile Application
- **[SmartKey_web](./SmartKey_web/README.md)** - Web Dashboard

### 3️⃣ Cấu hình mạng

Đảm bảo tất cả các thiết bị (server, mobile, web, ESP32) đều kết nối cùng một mạng WiFi. Cập nhật địa chỉ IP của server trong các file `.env`:

- `SmartKey/.env` → `API_URL`
- `SmartKey_web/.env` → `VITE_API_URL`

**Lưu ý**: File `.env` không được push lên GitHub, sử dụng `.env.example` làm template.

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js** + **Express.js** - Web framework
- **MongoDB** - Database
- **face-api.js** - Nhận diện khuôn mặt
- **MQTT** - IoT communication protocol
- **Docker** - Containerization

### Mobile App
- **React Native** - Cross-platform mobile development
- **Expo** - Development toolchain

### Web Dashboard
- **React** + **Vite** - Frontend framework
- **Tailwind CSS** - Styling
- **Zustand** - State management

## 📱 Tính năng chính

### ✅ Xác thực đa yếu tố
- Nhận diện khuôn mặt (Face Recognition)
- Quét thẻ RFID
- Mở khóa từ xa qua app/web

### 📊 Quản lý
- Quản lý người dùng và quyền truy cập
- Quản lý thẻ RFID
- Lịch sử truy cập chi tiết
- Dashboard thống kê

### 🔧 Điều khiển thiết bị
- Mở/khóa cửa từ xa
- Cấu hình hệ thống
- Theo dõi trạng thái real-time
- Thông báo sự kiện

## 🔌 Sơ đồ kết nối hệ thống

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   Mobile    │◄───────►│  Backend Server  │◄───────►│   ESP32     │
│     App     │  HTTP   │   (Node.js)      │  MQTT   │   Device    │
└─────────────┘         │   + MongoDB      │         └─────────────┘
                        │   + MQTT Broker  │
┌─────────────┐         │                  │
│     Web     │◄───────►│                  │
│  Dashboard  │  HTTP   └──────────────────┘
└─────────────┘
```

## 📦 Yêu cầu hệ thống

### Phát triển
- **Node.js** >= 16.x
- **Docker Desktop** (cho backend server)
- **MongoDB** (hoặc dùng Docker)
- **Expo CLI** (cho mobile development)
- **PlatformIO** (cho ESP32 firmware)

### Phần cứng
- **ESP32** DevKit
- **MFRC522 RFID Reader**
- **LCD 1602**
- **Servo Motor** hoặc **Solenoid Lock**
- **LED** và **Buzzer**
- **Camera** (cho face recognition - tích hợp trong app)

## 🔧 Development

### Chạy hệ thống BE với Docker Compose (docker cho BE)

```bash
# Từ thư mục gốc iot_ck
docker-compose up -d
```

### Chạy riêng lẻ từng service

```bash
# Backend Server
cd IoT_SmartLock_Server
npm install
npm start

# Mobile App
cd SmartKey
npm install
npx expo start

# Web Dashboard
cd SmartKey_web
npm install
npm run dev

# ESP32 Firmware
cd test
pio run --target upload
```

## 🧪 Testing

Mỗi component có hướng dẫn test riêng trong README của nó.

## 👥 Nhóm phát triển

**Course**: IT4735 - IoT and Applications  
**Mã lớp**: 162316
**Học kỳ**: 20251

## 🤝 Đóng góp

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 🔗 Links hữu ích

- [Node.js Documentation](https://nodejs.org/)
- [React Native Documentation](https://reactnative.dev/)
- [ESP32 Arduino Core](https://github.com/espressif/arduino-esp32)
- [MQTT Protocol](https://mqtt.org/)
- [face-api.js](https://github.com/justadudewhohacks/face-api.js)

---

**⚠️ Lưu ý bảo mật**: 
- Không commit file `.env` lên GitHub
