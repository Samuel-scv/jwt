import { NextFunction } from 'connect'
import {Request, Response} from 'express'
import jwt from "jsonwebtoken"


export interface AuthRequest extends Request{
    userId:number

}

export function authMiddleware(req:AuthRequest, res:Response, next:NextFunction){
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith("Bearer")){
        res.status(400).json({error:"token não fornecido"})
        return
    }

    const token = authHeader.split("")[1]

    try{
        const validateToken = jwt.verify(token,"algo")
        req.userId = validateToken.userId
        next()
    } catch{
        res.status(400).json({error:"token invalido"})
    }
}