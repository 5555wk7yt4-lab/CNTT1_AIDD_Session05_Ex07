# Báo cáo Bài tập 07: Quy ước cho màn Lịch theo phòng

## 1. Bảng đối chiếu từng dòng quy ước trong `AGENTS.md`

| STT | Quy ước trong `AGENTS.md` | Đạt / Không | Đã bấm gì để kiểm | Bằng chứng |
|---|---|---|---|---|
| 1 | Giữ nguyên 3 màn hiện có (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) và màu `#b3121b`, nút bo góc `8px`. | Đạt | Bấm lần lượt 3 nút `Phòng họp`, `Đặt phòng`, `Lịch của tôi` trên thanh điều hướng; kiểm tra hiển thị và thao tác hủy lịch. | `evidence/01-rooms.png`, `evidence/02-booking-form.png`, `evidence/03-my-bookings.png` |
| 2 | Màn `Lịch theo phòng` truy cập từ thanh điều hướng chính, cho phép chọn một phòng để xem lịch. | Đạt | Bấm nút `Lịch theo phòng` trên thanh điều hướng, sau đó mở dropdown `Chọn phòng` và chọn lần lượt `Phòng Sen`, `Phòng Trúc`, `Phòng Mai`. | `evidence/04-room-schedule-sen.png` |
| 3 | Chỉ hiển thị lịch chưa hủy (`cancelled_at IS NULL`), sắp xếp tăng dần theo ngày rồi giờ bắt đầu. | Đạt | Vào `Lịch của tôi`, bấm `Hủy lịch` → `Chắc chắn hủy` cho lịch `Demo cho khách` (`Phòng Mai`), rồi quay lại `Lịch theo phòng` chọn `Phòng Mai`: lịch đã hủy không còn xuất hiện. | `evidence/05-room-schedule-empty.png` |
| 4 | Mỗi thẻ lịch hiện tên cuộc họp, người đặt (`owner`), ngày dạng `"Thứ Hai, 14/12"`, giờ dạng `"09:00–10:00"`. | Đạt | Mở `Lịch theo phòng`, chọn `Phòng Sen` thấy `Họp nhóm tuần` / `Người đặt: Nam` / `Thứ Hai, 14/12 · 09:00–10:00`; chọn `Phòng Trúc` thấy `Phỏng vấn` / `Người đặt: Hà` / `Thứ Hai, 14/12 · 13:30–14:30`. | `evidence/04-room-schedule-sen.png` |
| 5 | Danh sách hiển thị bằng thẻ (`booking-card`), không dùng bảng. | Đạt | Quan sát bố cục danh sách trên `Lịch theo phòng` khi chọn `Phòng Sen` và `Phòng Trúc`. | `evidence/04-room-schedule-sen.png` |
| 6 | Khi phòng được chọn không có lịch, hiển thị hộp trạng thái rỗng (`empty-state`) với lời nhắn rõ ràng. | Đạt | Sau khi hủy lịch ở `Phòng Mai`, chọn `Phòng Mai` trong dropdown `Chọn phòng` thấy hộp trắng hiển thị `"Phòng này chưa có lịch đặt nào."`. | `evidence/05-room-schedule-empty.png` |
| 7 | Màn `Lịch theo phòng` chỉ để xem: không có nút sửa, đổi giờ hay hủy lịch. | Đạt | Kiểm tra các thẻ trên `Phòng Sen` và `Phòng Trúc`: hoàn toàn không có nút `Đổi giờ` hay `Hủy lịch`. | `evidence/04-room-schedule-sen.png` |
| 8 | Mọi thao tác đọc dữ liệu dùng `GET /api/rooms` và `GET /api/bookings`. | Đạt | Kiểm tra mạng/console khi mở `Lịch theo phòng`: gọi `/api/rooms` và `/api/bookings`, không phát sinh lỗi console. | `src/RoomSchedule.jsx` |

## 2. Kết quả kiểm tra lại 3 màn cũ

- **Phòng họp**: Tải đủ 3 phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) và nút `Đặt phòng này`. (`evidence/01-rooms.png`)
- **Đặt phòng**: Hiển thị đầy đủ các trường chọn phòng, nội dung, ngày, giờ bắt đầu/kết thúc và nút `Đặt phòng`. (`evidence/02-booking-form.png`)
- **Lịch của tôi**: Hiển thị danh sách lịch của `Nam`, hỗ trợ `Đổi giờ` và `Hủy lịch` với xác nhận `Chắc chắn hủy` / `Giữ lại`. (`evidence/03-my-bookings.png`)
