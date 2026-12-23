import { useState } from 'react';

const emptyForm = { room: '', bookedBy: '', startTime: '', endTime: '' };

export default function BookingForm({ rooms, onCreate }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      // datetime-local has no time zone, so convert to ISO (UTC) before sending.
      await onCreate({
        ...form,
        startTime: new Date(form.startTime).toISOString(),
        endTime: new Date(form.endTime).toISOString(),
      });
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Room
        <select name="room" value={form.room} onChange={handleChange} required>
          <option value="">Select a room</option>
          {rooms.map((room) => (
            <option key={room}>{room}</option>
          ))}
        </select>
      </label>
      <label>
        Your name
        <input name="bookedBy" value={form.bookedBy} onChange={handleChange} maxLength={60} required />
      </label>
      <label>
        Start
        <input type="datetime-local" name="startTime" value={form.startTime} onChange={handleChange} required />
      </label>
      <label>
        End
        <input type="datetime-local" name="endTime" value={form.endTime} onChange={handleChange} required />
      </label>
      {error && <p className="error">{error}</p>}
      <button disabled={saving}>{saving ? 'Booking...' : 'Book room'}</button>
    </form>
  );
}
