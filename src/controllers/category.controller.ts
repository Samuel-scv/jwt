import { Request, Response } from "express"
import { Category } from "../interfaces/category.interface.js"
import { prisma } from "../../lib/prisma.js"

export async function CreateCategory(req: Request, res: Response) {
    const { name }: Category = req.body
    console.log(req.body);

    if (!name) {
        res.status(400).json({ error: "todos os dados são obrigatorios" })
    }
    try {

        const category = await prisma.category.create({
            data: {
                name
            },
            select: {
                id: true
            }

        })
        console.log(category);

        res.status(200).json(category)
    } catch {
        res.status(400).json({ error: "erro ao criar categoria" })
    }
}

export async function ListCategory(req: Request, res: Response) {
    try{
        const categorias = await prisma.category.findMany({
            select:{ id:true, name:true}
        })
        res.status(200).json(categorias)  
    }catch{
        res.status(200).json("ue????")
    }
}
