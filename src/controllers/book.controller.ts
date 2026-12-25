import { Request , Response , Router } from "express";
import { IBookService } from "../services/book.service.interface";
import { NotFoundError , ValidationError } from "../errors/errors";

export class BookController{
    constructor(private readonly service: IBookService) {}

    routes(): Router {
        const router = Router();
        router.get("/getBooks", this.getAll);
        router.post("/addBook", this.create);
        router.delete("/deleteBook/:id", this.remove);
        return router;
    }

    getAll = (req: Request, res: Response): void => {
        res.status(200).json(this.service.getAllBooks());
    };

    create = (req: Request, res: Response): void => {
        try {
            const book = this.service.addBook(req.body ?? {});
            res.status(201).json(book);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    remove = (req: Request, res: Response): void => {
    const id = Number(req.params.id);
        if (!Number.isInteger(id)) {
            res.status(400).json({ error: "id must be a number" });
            return;
        }
        try {
            this.service.deleteBook(id);
            res.status(204).send();
        } catch (error) {
            this.handleError(error, res);
        }
    };

    handleError(error: unknown, res: Response): void {
        if (error instanceof ValidationError) {
            res.status(400).json({ error: error.message });
        } else if (error instanceof NotFoundError) {
            res.status(404).json({ error: error.message });
        } else {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}