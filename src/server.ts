import express from 'express'
import {prisma} from '../lib/prisma.js'
import userRouter from './routes/user.routes.js'


const port = 3000
const app = express() 
app.use(express.json())
app.use("/user", userRouter)

app.listen(port, () => {
    console.log(`🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀funfando na ${port}`)
})


export default app