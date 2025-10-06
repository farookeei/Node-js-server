 module.exports = (err, req, res, next) => {
    console.error(err && err.stack ? err.stack : err);
  
    // Mongoose validation
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
  
    // Duplicate key (e.g., unique email)
    if (err.code && err.code === 11000) {
      const key = Object.keys(err.keyValue || {}).join(', ');
      return res.status(409).json({ error: `Duplicate key: ${key}` });
    }
  
    // JWT errors
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  
    // fallback
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
  };
  