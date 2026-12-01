// Mongoose 8 rejects string sort values like "-1"; map query input to 1/-1.
function sortOrder (orderBy) {
  return ['-1', 'desc', 'descending'].includes(String(orderBy).toLowerCase()) ? -1 : 1
}

module.exports = sortOrder
