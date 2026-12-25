import { Book , NewBook } from "../model/book";
import { IBookRepository } from "../repositories/book.repository.interface";
import { IBookService } from "./book.service.interface";
import { ValidationError , NotFoundError } from "../errors/errors";

export class BookService implements IBookService {

    constructor(private readonly repository: IBookRepository) {}

    getAllBooks(): Book[] {
        return this.repository.findAll();
    }

    addBook(book: NewBook): Book {
        if(typeof book.title != "string" || book.title.trim() == ""){
            throw new ValidationError("title is required and cannot be empty");
        }
        if (typeof book.author !== "string" || book.author.trim() === "") {
            throw new ValidationError("author is required and cannot be empty");
        }

        return this.repository.save({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            publishedYear: book.publishedYear
        });
    }

    deleteBook(id: number): void {
        const deleted = this.repository.deleteById(id);
        if (!deleted) {
            throw new NotFoundError(`Book with id ${id} not found`);
        }
    }
}