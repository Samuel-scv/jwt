import { Request, Response } from "express"
import { CreateUser, LoginUser, } from "../interfaces/user.interface.js"
import { prisma } from "../../lib/prisma.js"
import jwt from "jsonwebtoken"

export async function registerUser(req: Request, res: Response) {
    const { email, password, username }: CreateUser = req.body
    console.log(req.body);

    if (!username || !password || !email) {
        res.status(400).json({ error: "todos os dados são obrigatorios" })
    }
    try {
        console.log("entreiii");

        const user = await prisma.user.create({
            data: {
                username, password, email
            },
            select: {
                id: true
            }

        })
        console.log(user);

        res.status(200).json(user)
    } catch {
        res.status(400).json({ error: "erro ao criar usuario" })
    }
}

export async function login(req: Request, res: Response) {
    const { email, password }: LoginUser = req.body

    if (!email || !password) {
        res.status(400).json({ error: "email e senha são obrigatorios" })
    }

    const user = await prisma.user.findUnique({where:{email}})

    if(!user || (user.password !== password)){
        res.status(400).json({error:"Cresenciais inválidas"})
        return
    }

    const token = jwt.sign(
        {
            userId:user.id,
            role:user.role
        },
        "algo",//colocar no env
        {expiresIn:"1h"}
    )
     res.json({token})
}

export async function listUsers(req: Request, res: Response) {
    try
    {const users = await prisma.user.findMany({
        select:{ username:true ,email:true }
    })

     res.status(200).json(users)}
     catch{
        res.status(400).json({error:"user não encontrados"})
     } 
    
}

