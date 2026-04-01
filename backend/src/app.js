import express from 'express';
import cors from 'cors';
import repoRouter from './routes/repo.routes.js';
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api",repoRouter);
app.get('/', (req, res) => {
    res.send('Server is running');
});

export default app;