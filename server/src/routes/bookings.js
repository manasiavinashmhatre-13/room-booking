const router = require('express').Router();
const { Booking, ROOMS } = require('../models/Booking');

router.get('/rooms', (req, res) => res.json(ROOMS));

router.get('/', async (req, res) => {
  res.json(await Booking.find().sort({ startTime: 1 }));
});

router.post('/', async (req, res) => {
  // Pick only the expected fields, never save req.body directly.
  const { room, bookedBy, startTime, endTime } = req.body ?? {};
  const booking = new Booking({ room, bookedBy, startTime, endTime });
  await booking.validate();

  // Two bookings overlap if each one starts before the other ends.
  const clash = await Booking.exists({
    room: booking.room,
    startTime: { $lt: booking.endTime },
    endTime: { $gt: booking.startTime },
  });
  if (clash) {
    return res.status(409).json({ message: 'Room is already booked for this time' });
  }

  await booking.save();
  res.status(201).json(booking);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Booking.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Booking not found' });
  res.status(204).end();
});

module.exports = router;
