const fs = require('node:fs');

exports.loggerMiddleware =function(req, res, next) {
  const log = `\n[${new Date().toISOString()}] ${req.method} ${req.path}`;
  fs.appendFileSync('log.txt', log, 'utf-8', err => {
    if (err) console.error('Failed to write log:', err);
  });
  next();
}
