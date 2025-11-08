import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'
import indexRouter from './routes/index.routes.js';
import redis from './redis-queue.js'

dotenv.config();

const app = express();
const PORT = 3000;

redis.connect();

app.use(cors());

app.use(express.json());

app.use('/api/v1' , indexRouter);

app.listen(PORT , () => {
     console.log(`upload service is running on port :: ${PORT}`);
})
