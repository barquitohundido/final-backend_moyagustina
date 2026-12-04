import mongoose from "mongoose"

const vinoSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    bodega: {type: String, required: true},
    varietal: {type: String, required: true},
    anada: Number,
    precio: {type: Number, required: true, min: 0},
    stock: {type: Number, default: 0, min: 0},
    descripcion: String
}, {timestamps: true})

const Vino = mongoose.model("vino", vinoSchema, "vinos")
export {Vino}
