const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./config/dbconnect');

const User = require('./models/user.model');
const Token = require('./models/token.model');
const OTP = require('./models/otp.model');

const authRoute = require('./routes/auth.route');

dotenv.config(); // ✅ Load .env first

const app = express();

app.use(express.json());
app.use('/auth', authRoute);

// ✅ Connect to DB and then start the server
sequelize.sync({ force: true })  // force: true will DROP TABLES and recreate them
  .then(() => {
    console.log('✅ Database synced');
    app.listen(process.env.DB_PORT || 3000, () => {
      console.log(`🚀 Server running on http://localhost:${process.env.DB_PORT || 3000}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error syncing database:', err);
  });

