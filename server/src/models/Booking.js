const mongoose = require('mongoose');

const ROOMS = ['Room A', 'Room B', 'Conference Hall'];

const bookingSchema = new mongoose.Schema(
  {
    room: { type: String, required: [true, 'Room is required'], enum: { values: ROOMS, message: 'Unknown room' } },
    bookedBy: { type: String, required: [true, 'Name is required'], trim: true, maxlength: [60, 'Name is too long'] },
    startTime: { type: Date, required: [true, 'Start time is required'] },
    endTime: {
      type: Date,
      required: [true, 'End time is required'],
      validate: {
        validator(value) {
          return value > this.startTime;
        },
        message: 'End time must be after start time',
      },
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = { Booking, ROOMS };
