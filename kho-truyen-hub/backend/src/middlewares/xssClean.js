/**
 * xssClean.js - Middleware sanitize HTML để chống XSS
 * Làm sạch các thẻ HTML nguy hiểm từ text editor
 */
const xssClean = (req, res, next) => {
  if (req.body) {
    // Loại bỏ các thẻ script và event handler nguy hiểm
    const sanitize = (str) => {
      if (typeof str !== 'string') return str;
      return str
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
        .replace(/javascript\s*:/gi, '');
    };

    const sanitizeObject = (obj) => {
      for (const key in obj) {
        if (typeof obj[key] === 'string') {
          obj[key] = sanitize(obj[key]);
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          sanitizeObject(obj[key]);
        }
      }
    };

    sanitizeObject(req.body);
  }
  next();
};

module.exports = xssClean;
