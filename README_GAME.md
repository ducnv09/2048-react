# Game 2048 - React + TypeScript

Một phiên bản hiện đại của game 2048 được xây dựng bằng React và TypeScript với đầy đủ tính năng và giao diện đẹp mắt.

## 🎮 Tính năng

### Tính năng chính
- ✅ **Lưới 4×4** có thể cấu hình (3×3, 5×5)
- ✅ **Sinh ngẫu nhiên** 2 ô ban đầu (90% là 2, 10% là 4)
- ✅ **Điều khiển đa dạng**: Phím mũi tên, WASD, vuốt cảm ứng, kéo thả chuột
- ✅ **Hợp nhất thông minh**: Mỗi ô chỉ được gộp 1 lần/lượt
- ✅ **Tính điểm**: Điểm = tổng giá trị các ô vừa gộp
- ✅ **Điều kiện thắng/thua**: Thắng khi đạt 2048, thua khi hết nước đi

### Tính năng nâng cao
- ✅ **Lưu trữ tự động**: LocalStorage lưu game state, best score
- ✅ **Hoàn tác (Undo)**: Tối đa 3 lần, lưu lịch sử 10 bước
- ✅ **Responsive design**: Tối ưu cho mobile và desktop
- ✅ **Animations mượt mà**: Cell xuất hiện, hợp nhất, di chuyển
- ✅ **Progress tracking**: Hiển thị tiến độ đến 2048
- ✅ **Hướng dẫn tương tác**: Expandable instructions

### UI/UX
- 🎨 **Giao diện đẹp**: Gradient backgrounds, smooth transitions
- 📱 **Mobile-first**: Touch-friendly, swipe gestures
- 🎯 **Accessibility**: Keyboard navigation, screen reader support
- 🌟 **Visual feedback**: Hover effects, active states, win animations

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 14+ 
- npm hoặc yarn

### Cài đặt
```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm start
```

Mở [http://localhost:3000](http://localhost:3000) để xem game.

### Build production
```bash
npm run build
```

### Chạy tests
```bash
npm test
```

## 🎯 Cách chơi

### Mục tiêu
Kết hợp các ô số để tạo ra ô **2048**!

### Điều khiển
- **Bàn phím**: Phím mũi tên hoặc WASD
- **Cảm ứng**: Vuốt theo hướng muốn di chuyển  
- **Chuột**: Kéo thả theo hướng muốn di chuyển

### Luật chơi
1. Mỗi lần di chuyển, tất cả các ô sẽ trượt theo hướng đó
2. Hai ô có cùng số sẽ **hợp nhất** thành một ô có giá trị gấp đôi
3. Sau mỗi nước đi, một ô mới (2 hoặc 4) sẽ xuất hiện ngẫu nhiên
4. Game kết thúc khi không còn nước đi hợp lệ

### Mẹo chơi
- Giữ ô có giá trị cao nhất ở một góc
- Xây dựng chuỗi số tăng dần về phía góc đó
- Tránh di chuyển ô có giá trị cao ra khỏi góc
- Sử dụng tính năng **Hoàn tác** một cách khôn ngoan

## 🏗️ Cấu trúc dự án

```
src/
├── components/          # React components
│   ├── Cell.tsx        # Component ô số
│   ├── GameBoard.tsx   # Bảng game chính
│   ├── ScoreBoard.tsx  # Bảng điểm và controls
│   ├── GameOverModal.tsx # Modal kết thúc game
│   ├── GameProgress.tsx # Thanh tiến độ
│   └── GameInstructions.tsx # Hướng dẫn chơi
├── hooks/              # Custom React hooks
│   ├── useInputHandler.ts # Xử lý input
│   └── useGameHistory.ts  # Quản lý lịch sử undo
├── services/           # Business logic services
│   └── storageService.ts # LocalStorage service
├── types/              # TypeScript type definitions
│   └── game.ts        # Game types và interfaces
├── utils/              # Utility functions
│   └── gameLogic.ts   # Core game logic
└── __tests__/          # Test files
```

## 🧪 Testing

Dự án bao gồm comprehensive test suite:

- **Unit tests**: Game logic, utilities
- **Component tests**: React components
- **Integration tests**: User interactions

```bash
# Chạy tất cả tests
npm test

# Chạy tests với coverage
npm test -- --coverage

# Chạy tests một lần (CI mode)
npm test -- --watchAll=false
```

## 🔧 Cấu hình

### Game settings
Có thể tùy chỉnh trong `src/types/game.ts`:

```typescript
export const DEFAULT_CONFIG: GameConfig = {
  gridSize: 4,           // Kích thước lưới (3-8)
  winValue: 2048,        // Giá trị thắng
  maxUndoCount: 3,       // Số lần undo tối đa
  newCellProbability: {
    value2: 0.9,         // 90% xuất hiện số 2
    value4: 0.1          // 10% xuất hiện số 4
  }
};
```

## 📱 Responsive Design

Game được tối ưu cho nhiều kích thước màn hình:

- **Desktop**: Full features, mouse + keyboard
- **Tablet**: Touch-optimized, swipe gestures  
- **Mobile**: Compact UI, thumb-friendly controls

## 🎨 Customization

### Themes
Có thể tùy chỉnh màu sắc trong CSS files:
- `src/App.css`: Global styles
- `src/components/*.css`: Component-specific styles

### Animations
Tùy chỉnh animations trong:
- `src/components/Cell.css`: Cell animations
- CSS keyframes cho các hiệu ứng

## 🛠️ Hướng dẫn Code từ đầu

Nếu bạn muốn tự code lại project này từ đầu, đây là thứ tự các bước và file cần tạo:

### 📋 Bước 1: Setup Project
```bash
npx create-react-app 2048-game --template typescript
cd 2048-game
```

### 📋 Bước 2: Tạo Types & Interfaces (Foundation)
**File đầu tiên cần tạo:**

#### `src/types/game.ts`
- Định nghĩa tất cả TypeScript interfaces
- `Cell`, `Grid`, `GameState`, `Direction` enum
- `GameStatus`, `CellValue`, `Position`
- `DEFAULT_CONFIG` với các cấu hình game

### 📋 Bước 3: Core Game Logic
**Thứ tự tạo các utility functions:**

#### `src/utils/gameLogic.ts`
1. **Basic functions** (tạo trước):
   ```typescript
   createEmptyCell()
   createEmptyGrid()
   createNewCell()
   getEmptyPositions()
   addRandomCell()
   cloneGrid()
   ```

2. **Movement logic** (tạo sau):
   ```typescript
   moveRowLeft()
   moveRowRight()
   moveColumnUp()
   moveColumnDown()
   moveGrid()
   ```

3. **Game state management**:
   ```typescript
   initializeGame()
   makeMove()
   canMove()
   continueGame()
   resetGame()
   ```

4. **Cheat functions** (optional):
   ```typescript
   removeValueFromGrid()
   addValueToRandomPosition()
   fillEmptyWithValue()
   ```

### 📋 Bước 4: Services Layer
#### `src/services/storageService.ts`
- LocalStorage wrapper
- Save/load game state
- Error handling và validation

### 📋 Bước 5: Custom Hooks
**Thứ tự tạo hooks:**

#### `src/hooks/useInputHandler.ts`
- Keyboard events (Arrow keys, WASD)
- Touch events (swipe gestures)
- Mouse events (drag & drop)

#### `src/hooks/useGameHistory.ts`
- Undo functionality
- History management
- Snapshot system

### 📋 Bước 6: UI Components
**Thứ tự tạo components (từ nhỏ đến lớn):**

#### 6.1 Basic Components
1. **`src/components/Cell.tsx` + `Cell.css`**
   - Individual cell display
   - Value-based styling
   - Animations (new, merged)

2. **`src/components/GameBoard.tsx` + `GameBoard.css`**
   - Grid layout
   - Cell positioning
   - Responsive design

#### 6.2 UI Components
3. **`src/components/ScoreBoard.tsx` + `ScoreBoard.css`**
   - Score display
   - Control buttons (New Game, Undo)
   - Move counter

4. **`src/components/GameProgress.tsx` + `GameProgress.css`**
   - Progress bar to 2048
   - Milestone markers
   - Visual feedback

5. **`src/components/GameInstructions.tsx` + `GameInstructions.css`**
   - Collapsible instructions
   - Control explanations
   - Game rules

#### 6.3 Advanced Components
6. **`src/components/GameOverModal.tsx` + `GameOverModal.css`**
   - Win/lose modal
   - Continue option
   - Score celebration

7. **`src/components/CheatPanel.tsx` + `CheatPanel.css`** (optional)
   - Cheat functionality
   - Multiple modes
   - Developer tools

### 📋 Bước 7: Main App Integration
#### `src/App.tsx` + `App.css`
- State management
- Component integration
- Event handling
- Layout và styling

### 📋 Bước 8: Testing
**Thứ tự tạo tests:**

1. **`src/utils/__tests__/gameLogic.test.ts`**
   - Unit tests cho core logic
   - Movement tests
   - Game state tests

2. **`src/App.test.tsx`**
   - Component integration tests
   - User interaction tests

### 📋 Bước 9: Styling & Polish
1. **Global styles** (`src/App.css`)
2. **Component-specific CSS**
3. **Responsive design**
4. **Animations & transitions**

### 🎯 Thứ tự ưu tiên phát triển:

#### **Phase 1: MVP (Minimum Viable Product)**
1. Types & basic game logic
2. Simple Cell & GameBoard components
3. Basic App integration
4. Core gameplay working

#### **Phase 2: Enhanced Features**
1. ScoreBoard với controls
2. LocalStorage integration
3. Input handling (keyboard/touch)
4. Win/lose conditions

#### **Phase 3: Polish & UX**
1. Animations & transitions
2. GameProgress & Instructions
3. GameOverModal
4. Responsive design

#### **Phase 4: Advanced Features**
1. Undo functionality
2. Game history
3. CheatPanel (developer tools)
4. Comprehensive testing

### 💡 Tips khi code:

#### **Development Strategy:**
- **Bottom-up approach**: Bắt đầu từ types → logic → components → integration
- **Test-driven**: Viết tests song song với logic
- **Incremental**: Từng bước một, test kỹ trước khi chuyển bước tiếp

#### **Common Pitfalls:**
- ❌ Không định nghĩa types đầy đủ từ đầu
- ❌ Logic di chuyển sai (rotation matrix phức tạp)
- ❌ Quên handle edge cases (grid đầy, không thể di chuyển)
- ❌ State management không consistent

#### **Best Practices:**
- ✅ TypeScript strict mode
- ✅ Functional programming approach
- ✅ Immutable state updates
- ✅ Component composition
- ✅ Custom hooks cho logic reuse
- ✅ CSS modules hoặc styled-components
- ✅ Responsive design từ đầu

### 📁 Final Project Structure:
```
src/
├── types/
│   └── game.ts                 # TypeScript definitions
├── utils/
│   ├── gameLogic.ts           # Core game logic
│   └── __tests__/
│       └── gameLogic.test.ts  # Logic tests
├── services/
│   └── storageService.ts      # LocalStorage wrapper
├── hooks/
│   ├── useInputHandler.ts     # Input management
│   └── useGameHistory.ts      # Undo functionality
├── components/
│   ├── Cell.tsx + .css        # Individual cell
│   ├── GameBoard.tsx + .css   # Game grid
│   ├── ScoreBoard.tsx + .css  # Score & controls
│   ├── GameProgress.tsx + .css # Progress bar
│   ├── GameInstructions.tsx + .css # Instructions
│   ├── GameOverModal.tsx + .css # Win/lose modal
│   └── CheatPanel.tsx + .css  # Developer tools
├── App.tsx + App.css          # Main application
└── App.test.tsx               # App tests
```

### ⏱️ Estimated Timeline:
- **Phase 1 (MVP)**: 2-3 days
- **Phase 2 (Enhanced)**: 2-3 days
- **Phase 3 (Polish)**: 1-2 days
- **Phase 4 (Advanced)**: 1-2 days
- **Total**: ~1 week for full-featured game

---

**Chúc bạn code thành công! 🎮💻**
