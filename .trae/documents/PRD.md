## 1. Tổng quan Sản phẩm
Game trồng trọt web đơn giản nơi người chơi có thể hóa thân thành một nông dân. Bắt đầu với một số vốn nhỏ, người chơi cần trồng các loại cây, chờ đợi thời gian sinh trưởng và thu hoạch để kiếm lợi nhuận.
- Mục đích chính: Mang lại trải nghiệm giải trí nhẹ nhàng, thư giãn thông qua việc quản lý nông trại và tài nguyên.
- Giá trị sản phẩm: Một trò chơi nhỏ gọn, trực quan, có thể chơi trực tiếp trên trình duyệt mà không cần cài đặt.

## 2. Tính năng Cốt lõi

### 2.1 Mô-đun Tính năng
1. **Bảng Điều khiển (Dashboard)**: Hiển thị thời gian chơi và số lượng vàng hiện có.
2. **Khu vực Nông trại (Farm Area)**: Bao gồm 6 ô đất để trồng trọt.
3. **Cửa hàng (Shop Modal)**: Nơi người chơi có thể mua các loại cây giống.

### 2.2 Chi tiết Trang
| Tên Trang | Tên Mô-đun | Mô tả Tính năng |
|-----------|------------|-----------------|
| Màn hình chính | Bảng Thông tin | Hiển thị Vàng hiện tại (khởi điểm: 3 vàng) và Thời gian chơi (đếm lên từ 0). Có một nút bấm để mở Cửa hàng. |
| Màn hình chính | Khu vực Trồng trọt | Gồm 6 ô đất. Ô đất trống có thể được chọn để gieo hạt. Ô đất đang trồng sẽ hiển thị loại cây, thời gian đếm ngược (định dạng mm:ss). Khi đếm ngược kết thúc, hiển thị nút "Thu hoạch" để nhận vàng. |
| Modal Cửa hàng | Danh sách Cây giống | Hiển thị 3 loại cây có thể trồng: <br>- Loại 1: Giá 1 vàng, thời gian lớn 1 phút, thu hoạch 2 vàng. <br>- Loại 2: Giá 5 vàng, thời gian lớn 5 phút, thu hoạch 15 vàng. <br>- Loại 3: Giá 20 vàng, thời gian lớn 30 phút, thu hoạch 100 vàng. |

## 3. Quy trình Cốt lõi
Người chơi bắt đầu với 3 vàng -> Mở Cửa hàng để mua hạt giống (loại 1) -> Chọn ô đất trống để trồng -> Đợi cây sinh trưởng -> Nhấn "Thu hoạch" khi cây chín -> Nhận vàng và tiếp tục chu kỳ.

```mermaid
flowchart TD
    A[Bắt đầu game với 3 Vàng] --> B{Kiểm tra Vàng}
    B -->|Đủ vàng| C[Mở Cửa hàng & Mua Cây]
    C --> D[Chọn Ô đất trống để Trồng]
    D --> E[Chờ thời gian sinh trưởng]
    E --> F[Thu hoạch]
    F --> G[Nhận Vàng]
    G --> B
    B -->|Không đủ vàng| H[Chờ thu hoạch các cây khác]
    H --> E
```

## 4. Thiết kế Giao diện Người dùng
### 4.1 Phong cách Thiết kế
- **Màu sắc chủ đạo**: Xanh lá cây (thiên nhiên, cỏ cây), nâu (đất), vàng (tiền tệ).
- **Phong cách Nút bấm**: Bo tròn, có hiệu ứng nổi 3D nhẹ, màu sắc nổi bật khi có thể tương tác (ví dụ: nút Thu hoạch màu cam/vàng sáng).
- **Phông chữ**: Các phông chữ sans-serif hiện đại, rõ ràng, bo tròn nhẹ nhàng (như Quicksand, Nunito) để tạo cảm giác thân thiện.
- **Bố cục**: Dạng lưới (Grid) 3x2 hoặc 2x3 cho khu vực trồng trọt, nằm ở trung tâm màn hình. Các thông số ở góc trên cùng.
- **Biểu tượng**: Sử dụng các emoji hoặc icon đơn giản (🌱, 🌾, 💰, ⏱️).

### 4.2 Tổng quan Thiết kế Trang
| Tên Trang | Tên Mô-đun | Các Yếu tố UI |
|-----------|------------|---------------|
| Màn hình chính | Bảng Thông tin | Chữ to, rõ ràng. Icon đồng xu cho Vàng, icon đồng hồ cho Thời gian. Nằm cố định ở góc trên màn hình. |
| Màn hình chính | Nông trại | 6 ô vuông màu nâu (đất). Khi có cây: thanh tiến trình (progress bar) hoặc số đếm ngược. Nút "Thu hoạch" nhấp nháy hoặc có màu nổi bật. |
| Modal Cửa hàng | Danh sách | Lớp phủ mờ (backdrop) phía sau. Card màu trắng/vàng nhạt, danh sách 3 loại cây với hình ảnh/icon, thông số (giá, thời gian, lợi nhuận) và nút "Mua & Trồng". |

### 4.3 Tính Tương thích
- Ưu tiên hiển thị tốt trên màn hình Desktop (bố cục ngang), tương thích và co giãn mượt mà trên thiết bị di động (mobile-adaptive) bằng cách chuyển lưới 3x2 thành 2x3, tối ưu hóa kích thước nút bấm cho thao tác chạm.
