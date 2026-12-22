# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Hoàn thành bài tập 07 ("Quy ước cho màn Lịch theo phòng") từ `starter-booking-app` và push lên `https://github.com/Thanh21062006/CNTT1_AIDD_Session05_Ex07.git` | Agent sao chép `starter-booking-app` sang `ex07/app`, soạn `AGENTS.md` (10 dòng, kiểm chứng được), tạo `src/RoomSchedule.jsx`, cập nhật `src/main.jsx`, build và kiểm thử toàn bộ 4 màn hình trên trình duyệt, chụp 5 ảnh vào `evidence/`, viết `answers.md` và push lên GitHub. | Chạy `npm run build`, mở `http://localhost:5190/` kiểm tra lần lượt 3 màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) và màn mới `Lịch theo phòng` (có lịch ở Phòng Sen/Trúc và trạng thái rỗng ở Phòng Mai sau khi hủy lịch). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không có chỗ lệch nào so với quy ước trong `AGENTS.md` khi kiểm thử thực tế trên trình duyệt.
- Phát hiện bằng cách nào: Bấm kiểm tra từng màn hình, chọn từng phòng trong dropdown, thử hủy 1 lịch ở `Lịch của tôi` để xác nhận lịch đã hủy biến mất khỏi `Lịch theo phòng` và hiện hộp `empty-state`.
- Đã xử lý và kiểm lại ra sao: Lưu đầy đủ 5 ảnh chụp màn hình vào `evidence/` và lập bảng đối chiếu chi tiết trong `answers.md`.
