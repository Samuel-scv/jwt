import { NextFunction } from 'connect'
import {Request, Response} from 'express'
import jwt, { JwtPayload } from "jsonwebtoken"
import { UserRole } from '../../generated/prisma/enums.js'


export interface AuthRequest extends Request{
    userId?:number
    role?:UserRole

}

export function authMiddleware(req:AuthRequest, res:Response, next:NextFunction){
    const authHeader = req.headers.authorization

    
    console.log(authHeader);
    
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        res.status(400).json({error:"token não fornecido"})
        return
    }
    
    const token = authHeader.split(" ")[1]!
    console.log(token);

    try{
        const validateToken = jwt.verify(token,"algo") as JwtPayload
        req.userId = validateToken.userId
        req.role = validateToken.role
        next()
    } catch{
        res.status(400).json({error:"token invalido"})
    }}