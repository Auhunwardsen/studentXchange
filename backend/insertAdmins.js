const bcrypt = require('bcryptjs');
const db = require('./db'); 

async function insertAdmins() {
  const admin1Pass = await bcrypt.hash('admin1pass', 10);
  const admin2Pass = await bcrypt.hash('admin2pass', 10);

  try {
    await db.query(`
      INSERT INTO users (email, password, isAdmin)
      VALUES 
        ('admin1@example.com', ?, TRUE),
        ('admin2@example.com', ?, TRUE)
    `, [admin1Pass, admin2Pass]);

    console.log('✅ Admin users inserted.');
  } catch (err) {
    console.error('❌ Error inserting admins:', err);
  } finally {
    process.exit();
  }
}

insertAdmins();
