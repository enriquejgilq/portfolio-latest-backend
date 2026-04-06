import cors from 'cors'
import express from 'express'
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import routes from './src/routes/routes.js'
import { handleUndefinedRoutes } from './src/middleware/validator.middleware.js'

const app = express()
app.use(cookieParser())
const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim()) 
    : [];

const corsOptions = {
    origin: (origin, callback) => {
        // Log para que veas en tu terminal qué está pasando
        console.log('CORS check for origin:', origin);
        
        if (process.env.NODE_ENV === 'production' || !origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.error('CORS blocked for origin:', origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'x-auth-token'],
};

app.use(cors(corsOptions));

import authRoutes from './src/routes/auth.routes.js'

app.use(morgan("dev"));
app.use(express.json())
app.use('/api', routes)
app.use('/api/auth', authRoutes)
app.use(handleUndefinedRoutes);


export default app;
