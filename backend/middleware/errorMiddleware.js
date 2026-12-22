function notFound(req, res, next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(error, req, res, next) {
  let status = error.status || 500;
  let message = error.message || 'An unexpected server error occurred.';
  let errors;

  if (error.name === 'ValidationError') {
    status = 400;
    message = 'Please correct the highlighted application details.';
    errors = Object.values(error.errors).map(({ path, message: detail }) => ({ field: path, message: detail }));
  } else if (error.name === 'CastError' || error.name === 'BSONError') {
    status = 400;
    message = 'The application ID is invalid.';
  } else if (error.code === 11000) {
    status = 409;
    message = 'A record with these details already exists.';
  } else if (status === 500) {
    message = 'The server could not complete this request. Please try again.';
    console.error(error);
  }

  res.status(status).json({ success: false, message, ...(errors ? { errors } : {}) });
}

module.exports = { notFound, errorHandler };
