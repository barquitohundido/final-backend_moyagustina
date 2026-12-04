import express from "express"
import { connectMongoDB } from "./config/connectMongoDB.js"
import {vinosRouter} from "./routes/vinosRouter.js"
import {usersRouter} from "./routes/usersRouter.js"

process.loadEnvFile()
const PORT = process.env.PORT
const URI_DB = process.env.URI_DB
const app = express()
app.use(express.json())

app.get("/", (req, res) =>{
    res.json({mensaje: "Bienvenidos! Unidos por los vinos :)"})
    })
    app.use("/vinos", vinosRouter)
    app.use("/users", usersRouter)
    
    const main = async () =>{
    await connectMongoDB(URI_DB)
    app.listen(PORT, () =>{
        console.log(`Servidor por el puerto http://localhost:${PORT}`)
    })
}
main()