require('dotenv').config();
require('./models/relationships')

const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const express = require('express');
const cors = require('cors');
const sequelize = require('./database/dbConfig');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');
const userRoutes = require('./routes/userRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const medicalRecordRoutes = require('./routes/medicalRecordRoutes');

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());

// Session store
const sessionStore = new SequelizeStore({
  db: sequelize,
  tableName: 'Sessions',
  checkExpirationInterval: 15 * 60 * 1000, 
  // expiration: 24 * 60 * 60 * 1000,
  expiration: 15 * 60 * 1000  
});

// Configure express-session
app.use(session({
  secret: process.env.SESSION_SECRET,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // use HTTPS in prod
    maxAge: 1000 * 60 * 60 * 24, // 1 day
    sameSite: 'lax',
  }
}));

// Sync session table (in dev use alter:true)
sessionStore.sync();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users',userRoutes);
app.use('/api/schedules',scheduleRoutes);
app.use('/api/appointments',appointmentRoutes);
app.use('/api/medicalRecords',medicalRecordRoutes);

// Error handler must be last
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log('Server is running on port ' + process.env.PORT);
});
