require('dotenv/config');
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const router = require('./routes/router')
const sequelize = require('./db');
const User = require('./models/User');
const Auth = require('./routes/auth');
const userRoutes = require('./routes/users');
const skillRoutes = require('./routes/skills'); 
const jobRoutes = require('./routes/jobRoutes');
const http = require('http');
const { Server } = require('socket.io');
const messagesRouter = require('./routes/messages');
const Message = require('./models/Message');
const applicationRoutes = require('./routes/applicationRoutes');
const verifyToken = require('./middleware/verifyToken');

const app = express()

const Job = require('./models/Job');

require('dotenv').config();
console.log('🔐 Loaded JWT_SECRET:', process.env.JWT_SECRET);


// Test DB connection and fetch jobs
;(async () => {
  try {
    const jobs = await Job.findAll();
    console.log(`🧪 Startup test: found ${jobs.length} jobs in the database`);
  } catch (err) {
    console.error('🧪 Startup test error fetching jobs:', err);
  }
})();

// Test route to fetch jobs without authentication
app.get('/api/test-jobs-public', async (req, res) => {
  try {
    const jobs = await Job.findAll();
    console.log(`🔍 /api/test-jobs-public → found ${jobs.length} job(s)`);
    return res.json(jobs);
  } catch (err) {
    console.error('❌ /api/test-jobs-public error:', err);
    return res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

async function getUsers() {
  try {
    const users = await User.findAll();
    //console.log("Testing database connection by fetching users...");
    //console.log(users.map(user => user.toJSON()));
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}

getUsers();

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))

const corsOptions = {
    origin: '*',
    credentials: true,
    optionSuccessStatus: 200
}
app.use(cors(corsOptions))

// Routes
app.get('/api/jobs', verifyToken, async (req, res) => {
  console.log('🧪 TEST /api/jobs override hit, user:', req.user?.id);
  try {
    const jobs = await Job.findAll();
    console.log(`🧪 TEST returning ${jobs.length} jobs`);
    return res.json(jobs);
  } catch (err) {
    console.error('🧪 TEST error fetching jobs:', err);
    return res.status(500).json({ error: 'Test fetch jobs failed' });
  }
});


app.use(
  '/api/jobs',
  verifyToken,          
  jobRoutes             
);

app.use('/api/auth', Auth)
app.use('/api/messages', messagesRouter);

app.use(
  '/api/applications',
  verifyToken,
  applicationRoutes
);

app.use('/api/skills', skillRoutes) // 👈 CORRECT route for skills
app.use('/api', userRoutes);

 
app.get('/api/test-skills', async (req, res) => {
  try {
    const Skill = require('./models/Skill'); // Correct path
    const skills = await Skill.findAll();
    res.json(skills);
  } catch (err) {
    console.error('Test Skills Error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.use('/', router)

const port = process.env.PORT || 4000

async function startServer() {
  // Connect & sync
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await Message.sync();  
    console.log('Message model synced');
  } catch (err) {
    console.error('DB connection/sync error:', err);
    process.exit(1);
  }

    // HTTP + Socket.IO
    const server = http.createServer(app);
    const io = new Server(server, { cors: corsOptions });
  
    io.on('connection', socket => {
      console.log('Socket connected:', socket.id);
  
      socket.on('join', ({ userId }) => {
        socket.join(userId);
      });
  
      socket.on('message', async ({ senderId, receiverId, message }) => {
        try {
          // persist
          const saved = await Message.create({
            senderId,
            receiverId,
            content: message
          });
          // broadcast back
          io.to(receiverId).emit('message', saved);
          io.to(senderId).emit('message', saved);
        } catch (err) {
          console.error('Socket message error:', err);
        }
      });
  
      socket.on('disconnect', () => {
        console.log('Socket disconnected:', socket.id);
      });
    });
  
    // Start listening
    const PORT = process.env.PORT || 4000;
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);

    });
  }
  
  startServer();