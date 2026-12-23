// All backend calls live here, so components never deal with fetch directly.
async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.message || 'Cannot reach the server');
  return data;
}

export const getRooms = () => request('/api/bookings/rooms');
export const getBookings = () => request('/api/bookings');
export const createBooking = (booking) => request('/api/bookings', { method: 'POST', body: JSON.stringify(booking) });
export const deleteBooking = (id) => request(`/api/bookings/${id}`, { method: 'DELETE' });
