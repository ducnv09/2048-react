# 🎮 Game 2048 - React TypeScript

Một phiên bản hoàn chỉnh của game 2048 được xây dựng bằng React + TypeScript với đầy đủ tính năng và cheat tools.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Open browser at http://localhost:3000
```

## ✨ Features

- 🎯 **Core Gameplay**: Di chuyển và merge các ô để đạt 2048
- 🎮 **Multiple Controls**: Keyboard (Arrow keys, WASD), Touch (swipe), Mouse (drag)
- 💾 **Auto Save**: Tự động lưu game state và best score
- ↩️ **Undo Function**: Hoàn tác tối đa 3 lần
- 📱 **Responsive**: Hoạt động mượt mà trên mọi thiết bị
- 🎨 **Smooth Animations**: Hiệu ứng mượt mà và professional
- 🔧 **Cheat Panel**: Developer tools với 3 chế độ cheat

## 🎮 How to Play

1. **Mục tiêu**: Merge các ô để tạo ra ô 2048
2. **Di chuyển**: Sử dụng phím mũi tên hoặc WASD
3. **Merge**: Hai ô cùng số sẽ gộp thành một khi va chạm
4. **Thắng**: Đạt được ô 2048 (có thể tiếp tục chơi)
5. **Thua**: Không còn nước đi hợp lệ

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: CSS3 với Grid và Flexbox
- **Storage**: LocalStorage API
- **Testing**: Jest + React Testing Library
- **Build**: Create React App

## 📚 Documentation

- [Game Features & Instructions](README_GAME.md) - Chi tiết về tính năng và cách chơi
- [Development Guide](DEVELOPMENT_GUIDE.md) - Hướng dẫn code từ đầu chi tiết
- [Development Checklist](DEVELOPMENT_CHECKLIST.md) - Checklist để track progress

## 🧪 Available Scripts

### `npm start`
Chạy app ở development mode tại [http://localhost:3000](http://localhost:3000)

### `npm test`
Chạy test suite với Jest

### `npm run build`
Build app cho production

## 🎯 Development

Nếu bạn muốn code lại từ đầu, hãy xem:
- [Development Guide](DEVELOPMENT_GUIDE.md) - Hướng dẫn từng bước chi tiết
- [Development Checklist](DEVELOPMENT_CHECKLIST.md) - Checklist để track progress

### Project Structure
```
src/
├── types/game.ts              # TypeScript definitions
├── utils/gameLogic.ts         # Core game logic
├── services/storageService.ts # LocalStorage wrapper
├── hooks/                     # Custom React hooks
├── components/                # React components
└── App.tsx                    # Main application
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**Chúc bạn chơi game vui vẻ! 🎮**
