import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([fetch('/api/rooms'), fetch('/api/bookings')])
      .then(async ([roomsRes, bookingsRes]) => {
        if (!roomsRes.ok || !bookingsRes.ok) {
          throw new Error('Không tải được lịch theo phòng');
        }
        const [roomsData, bookingsData] = await Promise.all([roomsRes.json(), bookingsRes.json()]);
        if (active) {
          setRooms(roomsData);
          setBookings(bookingsData);
          if (roomsData.length > 0) {
            setSelectedRoomId(String(roomsData[0].id));
          }
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải lịch theo phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  const roomBookings = bookings
    .filter((booking) => String(booking.roomId) === String(selectedRoomId))
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  return (
    <section aria-label="Lịch theo phòng">
      <label style={{marginBottom: 16}}>
        Chọn phòng
        <select value={selectedRoomId} onChange={(event) => setSelectedRoomId(event.target.value)}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>

      {roomBookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
