"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoController = void 0;
const prisma_1 = require("../config/prisma");
class TodoController {
    async getAllTodos(req, res) {
        try {
            const completed = req.query.completed;
            const filter = completed ? { completed: completed === 'true' } : {};
            const todos = await prisma_1.prisma.todo.findMany({
                where: filter,
                orderBy: { createdAt: 'desc' }
            });
            return res.status(200).json(todos);
        }
        catch (error) {
            console.error("Error fetching todos:", error);
            return res.status(500).json({ message: "Error ao listar tarefas" });
        }
    }
    async createTodo(req, res) {
        try {
            const { title, description } = req.body;
            if (!title) {
                return res.status(400).json({ message: "o titulo é obrigatorio" });
            }
            const todo = await prisma_1.prisma.todo.create({
                data: {
                    title,
                    description,
                }
            });
            return res.status(201).json(todo);
        }
        catch (error) {
            console.error("Error ao criar a tarefa", error);
            return res.status(500).json({ message: "Error ao criar a tarefa" });
        }
    }
    async updateTodo(req, res) {
        try {
            const { id } = req.params;
            const { title, description, completed } = req.body;
            const todoExists = await prisma_1.prisma.todo.findUnique({
                where: { id: Number(id) }
            });
            if (!todoExists) {
                return res.status(404).json({ message: "Tarefa não encontrada" });
            }
            const updateTodo = await prisma_1.prisma.todo.update({
                where: { id: Number(id) },
                data: {
                    title,
                    description,
                    completed
                }
            });
            return res.status(200).json(updateTodo);
        }
        catch (error) {
            console.error("Error ao atualizar a tarefa", error);
            return res.status(500).json({ message: "Error ao atualizar a tarefa" });
        }
    }
    async deleteTodo(req, res) {
        try {
            const { id } = req.params;
            const todoExists = await prisma_1.prisma.todo.findUnique({
                where: { id: Number(id) }
            });
            if (!todoExists) {
                return res.status(404).json({ message: "Tarefa não encontrada" });
            }
            await prisma_1.prisma.todo.delete({
                where: { id: Number(id) }
            });
            return res.status(204).send();
        }
        catch (error) {
            console.error("Error ao deletar a tarefa", error);
            return res.status(500).json({ message: "Error ao deletar a tarefa" });
        }
    }
    async getTodoById(req, res) {
        try {
            const { id } = req.params;
            const todo = await prisma_1.prisma.todo.findUnique({
                where: { id: Number(id) }
            });
            if (!todo) {
                return res.status(404).json({ message: "Tarefa não encontrada" });
            }
            return res.status(200).json(todo);
        }
        catch (error) {
            console.error("Error ao buscar a tarefa", error);
            return res.status(500).json({ message: "Error ao buscar a tarefa" });
        }
    }
}
exports.TodoController = TodoController;
