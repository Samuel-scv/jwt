import express from 'express'
import userRouter from './routes/user.routes.js'
import categoryRouter from './routes/category.routes.js'
import gameRouter from './routes/game.routes.js'


const port = 3000
const app = express() 
app.use(express.json())
app.use("/user", userRouter)
app.use("/category", categoryRouter)
app.use("/game", gameRouter )

app.listen(port, () => {
    console.log(`🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀funfando na ${port}`)
})


export default app