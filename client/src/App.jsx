import { useEffect, useState } from 'react';
import { createBooking, deleteBooking, getBookings, getRooms } from './api.js';
import BookingForm from './components/BookingForm.jsx';
import BookingList from './components/BookingList.jsx';

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = async () => setBookings(await getBookings());

  useEffect(() => {
    Promise.all([getRooms(), getBookings()])
      .then(([roomList, bookingList]) => {
        setRooms(roomList);
        setBookings(bookingList);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (booking) => {
    await createBooking(booking);
    await refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      setError('');
      await deleteBooking(id);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main>
      <h1>Room Booking</h1>
      {error && <p className="error">{error}</p>}
      <BookingForm rooms={rooms} onCreate={handleCreate} />
      {loading ? <p>Loading...</p> : <BookingList bookings={bookings} onDelete={handleDelete} />}
    </main>
  );
}
