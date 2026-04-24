import { Request, Response } from "express"
import { Game } from "../interfaces/game.interface.js"
import { prisma } from "../../lib/prisma.js"
import { AuthRequest } from "../middlewares/alth.middleware.js";

export async function CreateGame(req: AuthRequest, res: Response) {
    const { title, categoryId }: Game = req.body
    console.log(req.body);

    if (!title || !categoryId) {
        res.status(400).json({ error: "todos os dados são obrigatorios" })
    }
    try {

        const game = await prisma.game.create({
            data: { 
                title, 
                categoryId, 
                userId:req.userId! 
            },
            select: {  id: true, title:true, category:true  }
        })
        console.log(game);

        res.status(200).json(game)
    } catch {
        res.status(400).json({ error: "erro ao criar categoria" })
    }
}


export async function DeleteGame(req: Request, res: Response) {
    const { id } = req.params
    if(!id){
        res.status(400).json({error:"insira todos os dados"})
        return
    }

    const game = await prisma.game.findFirst({
        where:{
            id: +id
        }
    })
    if(!game){
        res.status(400).json("jogo não encontrado")
    }
    
    try{
     await prisma.game.delete({
        where:{ 
            id: +id
        }
    })
    res.status(200).json(`deletado otario ${id}`)
}catch{("lalalalalalalalalaalalalal")}}


export async function list(req: Request, res: Response) {
    const games = await prisma.game.findMany({
        select:{
            id:true,
            title:true,
            createdAt:true,
        category:{
            select:{
                id:true,
                name:true
            }
        }
        }
    })

    res.status(200).json(games)
}