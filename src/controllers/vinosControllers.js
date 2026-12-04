import {Vino} from "../models/vinoModel.js"

const verVinos = async (req, res) =>{
    try{
        const data = await Vino.find()
        return res.json(data)
    } catch(error){
        return res.status(500).json({error: "Error al ver los vinos"})
    }}

const verVino = async (req, res) =>{
    try{
        const vino = await Vino.findById(req.params.id)
        if(!vino){
            return res.status(404).json({error: "No se encuentra el vino"})
        }
        return res.json(vino)
    } catch(error){
        return res.status(400).json({error: "Error al buscar el vino"})
    }}

const agregarVino = async (req, res) =>{
    try{
        const nuevoVino = await Vino.create(req.body)
        return res.status(201).json(nuevoVino)
    } catch(error){
        return res.status(400).json({error: "Error al agregar el vino"})
    }}

const modificarVino = async (req, res) =>{
    try{
        const vino = await Vino.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true})
        if(!vino){
            return res.status(404).json({error: "No se encuentra el vino"})
        }
        return res.json(vino)
    } catch(error){
        return res.status(400).json({error: "Error al modificar el vino"})
    }}

const eliminarVino = async (req, res) =>{
    try{
        const vino = await Vino.findByIdAndDelete(req.params.id)
        if(!vino){
            return res.status(404).json({error: "Vino inexistente"})
        }
        return res.json({mensaje: "Vino eliminado!"})
    } catch(error){
        return res.status(400).json({error: "Error! No se pudo eliminar el vino"})
    }
}
export {verVinos, verVino, agregarVino, modificarVino, eliminarVino}