## 1. Thiết kế Kiến trúc
Trò chơi Nông trại này sẽ được xây dựng hoàn toàn ở phía Client (Frontend) như một ứng dụng đơn trang (SPA), tận dụng React state để quản lý trạng thái trò chơi theo thời gian thực (real-time). Không có yêu cầu backend từ người dùng.

```mermaid
graph TD
    A[Frontend: React Application] --> B[Giao diện Người dùng]
    A --> C[Game State Manager: React Context / Hooks]
    C --> D[Quản lý Thời gian: setInterval / requestAnimationFrame]
    C --> E[Trạng thái Ô đất: Array 6 phần tử]
    C --> F[Kho Vàng: Số nguyên]
```

## 2. Mô tả Công nghệ
- **Frontend Framework**: React@18 (sử dụng Functional Components và Hooks)
- **Công cụ Xây dựng & Khởi tạo**: Vite (tốc độ biên dịch và HMR nhanh)
- **Styling**: Tailwind CSS@3 (tiện lợi cho việc thiết kế UI đáp ứng, hệ thống lưới, và hiệu ứng hover/active)
- **Quản lý Trạng thái**: React `useState` và `useEffect` (để đếm ngược thời gian chơi và đếm ngược trên mỗi ô đất)
- **Icons**: Sử dụng Emoji hoặc thư viện `lucide-react` để hiển thị các biểu tượng cơ bản (tiền vàng, đồng hồ, cây giống).

## 3. Định nghĩa Route
| Route | Mục đích |
|-------|----------|
| `/` | Màn hình chính duy nhất chứa toàn bộ trò chơi (Bảng điều khiển, 6 ô đất, Modal Cửa hàng) |

## 4. Cấu trúc Trạng thái (Data Model)
Không có cơ sở dữ liệu backend, nhưng trạng thái ứng dụng cần được cấu trúc chặt chẽ trong React:

### 4.1 Định nghĩa Kiểu Dữ liệu (TypeScript Interface)
```typescript
type CropType = 'CROP_1' | 'CROP_2' | 'CROP_3';

interface CropDef {
  id: CropType;
  name: string;
  cost: number;
  timeToGrow: number; // tính bằng giây
  reward: number;
  icon: string;
}

interface Plot {
  id: number; // 0 -> 5
  cropId: CropType | null; // Loại cây đang trồng, null nếu trống
  plantedAt: number | null; // Timestamp lúc trồng (ms)
  readyToHarvest: boolean;
}

interface GameState {
  gold: number;
  playTime: number; // thời gian chơi tính bằng giây
  plots: Plot[];
}
```

### 4.2 Cấu hình Cây giống
- **CROP_1**: { name: 'Mầm Xanh', cost: 1, timeToGrow: 60, reward: 2, icon: '🌱' }
- **CROP_2**: { name: 'Cây Trưởng Thành', cost: 5, timeToGrow: 300, reward: 15, icon: '🌿' }
- **CROP_3**: { name: 'Cây Cổ Thụ', cost: 20, timeToGrow: 1800, reward: 100, icon: '🌳' }

## 5. Quản lý Thời gian & Logic
- Vòng lặp đếm thời gian (Game Loop): Sử dụng `useEffect` với `setInterval` 1000ms để tăng bộ đếm thời gian chơi tổng.
- Vòng lặp đếm ngược của ô đất: Tính toán phần trăm phát triển dựa trên `Date.now() - plantedAt` so với `timeToGrow`. Nếu đạt 100%, chuyển trạng thái `readyToHarvest = true`.
- Khi nhấn "Thu hoạch" (Harvest), cộng `reward` vào số Vàng hiện tại, và đặt lại ô đất thành trạng thái rỗng (`null`).
