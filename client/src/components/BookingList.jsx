const format = (value) => new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

export default function BookingList({ bookings, onDelete }) {
  if (bookings.length === 0) return <p>No bookings yet.</p>;

  return (
    <ul>
      {bookings.map((b) => (
        <li key={b._id}>
          <div>
            <strong>{b.room}</strong> - {b.bookedBy}
            <br />
            {format(b.startTime)} to {format(b.endTime)}
          </div>
          <button onClick={() => onDelete(b._id)}>Cancel</button>
        </li>
      ))}
    </ul>
  );
}
