import jwt from "jsonwebtoken"

const authMiddleware = (req, res, next)=>{
    try{
        const authorization = req.headers.authorization
        if(!authorization || !authorization.startsWith("Bearer ")){
            return res.status(401).json({error: "Debe iniciar sesion!"})
        }

        const token = authorization.split(" ")[1]
        const decoded = jwt.verify(token, process.env.SECRET_KEY)
        req.user = decoded
        next()
    } catch(error){
        return res.status(401).json({error: "Token invalido o vencido!"})
    }}
    
export {authMiddleware}
