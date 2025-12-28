const NodeCache = require('node-cache');
// Standard TTL is 300 seconds (5 minutes)
const cache = new NodeCache({ stdTTL: 300, checkperiod: 320 });

module.exports = cache;
