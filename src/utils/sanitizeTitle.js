module.exports = function sanitizeTitle(title) {
  return title.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
};
