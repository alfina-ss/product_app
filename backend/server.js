const express = require('express')
const cors = require('cors')

const connectDB = require('./db/connection')
require('dotenv').config()

const server = express()
const port = process.env.port
server.use(cors())
connectDB()

server.use(express.json());
server.use(express.urlencoded({ extended: true }));

const postRouter = require('./routes/postRoutes')
const userRouter = require('./routes/userRoutes')

server.use('/', postRouter)
server.use('/users', userRouter);

// const product=require('./models/product')
// const user=require('./models/user')
server.listen(port, () => {
    console.log(`server is listening ${port}`);

})