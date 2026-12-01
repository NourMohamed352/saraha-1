import'dotenv/config';
import express from 'express';
const app = express();
import './common/db/connection.js';
import mongoose from "mongoose";
import {authRouter} from "./app/auth/auth.route.js";
import {userRouter} from "./app/users/user.route.js";
import {massageRouter} from "./app/massage/massage.route.js";
console.log(massageRouter);

app.use(express.json());

app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);
app.use('/api/massage',massageRouter);
app.use((error, req, res,next) => {
     res.json({massage: error.message , success: false});
});

const server = app.listen(3000 , () =>
    console.log('Server is running on port 3000.')
);

const shutdown = async () => {
     await mongoose.disconnect;
     server.close();
     process.exit(0);
};

process.on('SIGINT', shutdown);

process.on('SIGTERM', shutdown);

