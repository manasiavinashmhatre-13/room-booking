// Express recognises an error handler by its four arguments.
const errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => (e.name === 'CastError' ? `Invalid ${e.path}` : e.message));
    return res.status(400).json({ message: message.join(', ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: `Invalid ${err.path}` });

  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Something went wrong' : err.message });
};

module.exports = errorHandler;
