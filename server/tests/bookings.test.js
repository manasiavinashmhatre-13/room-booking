const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

const booking = (overrides = {}) => ({
  room: 'Room A',
  bookedBy: 'Asha',
  startTime: '2027-01-10T10:00:00Z',
  endTime: '2027-01-10T11:00:00Z',
  ...overrides,
});
const create = (data) => request(app).post('/api/bookings').send(data);

describe('Bookings API', () => {
  let mongo;

  before(async () => {
    mongo = await MongoMemoryServer.create();
    await mongoose.connect(mongo.getUri());
  });
  after(async () => {
    await mongoose.disconnect();
    await mongo?.stop();
  });
  beforeEach(() => mongoose.connection.db.dropDatabase());

  it('creates and lists a booking', async () => {
    assert.strictEqual((await create(booking())).status, 201);
    const res = await request(app).get('/api/bookings');
    assert.strictEqual(res.body.length, 1);
  });

  it('rejects missing fields', async () => {
    assert.strictEqual((await create({})).status, 400);
  });

  it('rejects an end time before the start time', async () => {
    const res = await create(booking({ endTime: '2027-01-10T09:00:00Z' }));
    assert.strictEqual(res.status, 400);
  });

  it('rejects an invalid date', async () => {
    assert.strictEqual((await create(booking({ startTime: 'abc' }))).status, 400);
  });

  it('rejects an overlapping booking', async () => {
    await create(booking());
    const res = await create(booking({ startTime: '2027-01-10T10:30:00Z', endTime: '2027-01-10T11:30:00Z' }));
    assert.strictEqual(res.status, 409);
  });

  it('allows back-to-back bookings and other rooms', async () => {
    await create(booking());
    const next = await create(booking({ startTime: '2027-01-10T11:00:00Z', endTime: '2027-01-10T12:00:00Z' }));
    const other = await create(booking({ room: 'Room B' }));
    assert.strictEqual(next.status, 201);
    assert.strictEqual(other.status, 201);
  });

  it('deletes a booking, then returns 404', async () => {
    const { body } = await create(booking());
    assert.strictEqual((await request(app).delete(`/api/bookings/${body._id}`)).status, 204);
    assert.strictEqual((await request(app).delete(`/api/bookings/${body._id}`)).status, 404);
  });

  it('returns 400 for a malformed id', async () => {
    assert.strictEqual((await request(app).delete('/api/bookings/123')).status, 400);
  });
});
