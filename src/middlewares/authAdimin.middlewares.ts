import {Request, Response, NextFunction} from 'express'
import { AuthRequest } from './alth.middleware.js'

export function requereAdminMiddleware(req:AuthRequest, res:Response, next:NextFunction){
    if(req.role !=="ADMIN"){
      res.status(304).json({error:"vc não o adm"})
    }
}

//criar sistema de login separado que tenha como padção o role ADMIN
