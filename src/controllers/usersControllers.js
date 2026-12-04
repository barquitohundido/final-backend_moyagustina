
import {User} from "../models/userModel.js"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"

const registerUser = async (req, res) =>{
    try{
        const {name, email, password} = req.body

        if(!name || !email || !password){
            return res.status(400).json({error: "Se olvidó datos!"})
        }

        if(typeof password !== "string" || password.length < 6 || Buffer.byteLength(password) > 72){
            return res.status(400).json({error: "Contraseña invalida, tipee sobrio"})
        }

        const foundUser = await User.findOne({email})
        if(foundUser){
            return res.status(400).json({error: "Impostor! Este borracho ya está registrado."})
        }

        const passwordHash = await bcryptjs.hash(password, 10)
        const newUser = await User.create({
            name,
            email,
            password: passwordHash
        })
        return res.status(201).json({
            mensaje: "Bienvenido, borracho! Estás registrado con éxito!",
            name: newUser.name,
            email: newUser.email
        })
    } catch(error){
        return res.status(500).json({error: "Error al registrar borracho"})
    }
}

const loginUser = async (req, res) =>{
    try{
        const {email, password} = req.body

        if(typeof email !== "string" || typeof password !== "string" || !email || !password){
            return res.status(400).json({error: "Faltan datos!"})
        }

        const foundUser = await User.findOne({email})
        if(!foundUser){
            return res.status(401).json({error: "Credenciales inválidas, no beba más."})
        }

        const passwordValidated = await bcryptjs.compare(password, foundUser.password)
        if(!passwordValidated){
            return res.status(401).json({error: "Credenciales invalidas!"})
        }

        const token = jwt.sign({id: foundUser._id, name: foundUser.name}, process.env.SECRET_KEY, {expiresIn: "1h"})

        return res.json({token})
    } catch(error){
        return res.status(500).json({error: "Error al iniciar sesion! Tipee bien, no sea borracho."})
    }
}
export {registerUser, loginUser}
