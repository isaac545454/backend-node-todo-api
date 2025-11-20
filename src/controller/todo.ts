import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export class TodoController {
    async getAllTodos(req: Request, res: Response) {
        try {
            const completed = req.query.completed as string | undefined;

            const filter = completed ? { completed: completed === 'true' } : {};

            const todos = await prisma.todo.findMany({
                where: filter,
                orderBy: { createdAt: 'desc' }
            })

            return res.status(200).json(todos);
        } catch (error) {
            console.error("Error fetching todos:", error);
            return res.status(500).json({ message: "Error ao listar tarefas" });
        }
    }

    async createTodo(req: Request, res: Response) {
        try {
            const { title, description } = req.body;

            if (!title) {
                return res.status(400).json({ message: "o titulo é obrigatorio" });
            }

            const todo = await prisma.todo.create({
                data: {
                    title,
                    description,
                }
            })

            return res.status(201).json(todo);

        } catch (error) {
            console.error("Error ao criar a tarefa", error);
            return res.status(500).json({ message: "Error ao criar a tarefa" });
        }
    }

}