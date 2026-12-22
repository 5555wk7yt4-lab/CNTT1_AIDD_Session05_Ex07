# Quy ước dự án

- Giữ nguyên 3 màn hiện có (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) và màu `#b3121b`, nút bo góc `8px`.
- Màn `Lịch theo phòng` truy cập từ thanh điều hướng chính, cho phép chọn một phòng để xem lịch.
- Chỉ hiển thị lịch chưa hủy (`cancelled_at IS NULL`), sắp xếp tăng dần theo ngày rồi giờ bắt đầu.
- Mỗi thẻ lịch hiện tên cuộc họp, người đặt (`owner`), ngày dạng `"Thứ Hai, 14/12"`, giờ dạng `"09:00–10:00"`.
- Danh sách hiển thị bằng thẻ (`booking-card`), không dùng bảng.
- Khi phòng được chọn không có lịch, hiển thị hộp trạng thái rỗng (`empty-state`) với lời nhắn rõ ràng.
- Màn `Lịch theo phòng` chỉ để xem: không có nút sửa, đổi giờ hay hủy lịch.
- Mọi thao tác đọc dữ liệu dùng `GET /api/rooms` và `GET /api/bookings`.
