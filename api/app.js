import express from 'express'
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from './utils/connectDB.js'

// Routers
import { authRouter } from './routes/authRoute.js'
import { serviceRouter } from './routes/serviceRoute.js'

dotenv.config();

const app = express();

// DB
// await connectDB();
app.use(async (req, res, next) => {
  try {
    console.log('connecting to DB...');
    
    await connectDB();
    next();
  } catch (err) {
    console.error("DB Connection Error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});


// Middlewares
app.use(express.json());
// app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));


// ROUTES

app.use('/api/auth', authRouter);
app.use('/api/auth', authRouter);
app.use('/api/services', serviceRouter);
// app.get("/", (req, res) => {
//     res.send("Welcome to EV API!");
// }); 

if (process.env.NODE_ENV !== 'production') {
    const port = process.env.PORT || 6500;
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

// For Vercel (not used locally)
export default app;



