# Sử dụng Node.js 20 LTS với Debian (bao gồm Python và build tools)
FROM node:20-bullseye

# Cài đặt dependencies hệ thống cho canvas và TensorFlow
RUN apt-get update && apt-get install -y \
    build-essential \
    python3 \
    python3-pip \
    libcairo2-dev \
    libpango1.0-dev \
    libjpeg-dev \
    libgif-dev \
    librsvg2-dev \
    && rm -rf /var/lib/apt/lists/*

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy package files
COPY package*.json ./

# Cài đặt dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 2701

# Start command
CMD ["npm", "start"]
