import mongoose from "mongoose"
const connectMongoDB = async (uri)=>{
    try {
        await mongoose.connect(uri)
        console.log("Conectado a MongoDB!")
    } catch (error) {
        console.log("Error! Al conectarse a MongoDB")
        throw error}
}
export {connectMongoDB}