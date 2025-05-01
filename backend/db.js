const mysql = require('mysql2');

const pool = mysql.createPool({
  host: '10.64.102.159',           // Use your IPv4 address (from ipconfig)
  user: 'ps25user',
  password: 'Secoms3190',
  database: 'studentxchange'
});

module.exports = pool.promise();
