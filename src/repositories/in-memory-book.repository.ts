import { Book , NewBook } from "../model/book";
import { IBookRepository } from "./book.repository.interface";

export class InMemoryBookRepository  implements IBookRepository{
    private books : Book[] = [];
    private nextId = 1;

    findAll(): Book[] {
        return [...this.books]
    }

    save(newBook: NewBook): Book {
        const book: Book = {id: this.nextId++ , ...newBook};
        this.books.push(book);
        return book;
    }

    deleteById(id: number): boolean {
        const index = this.books.findIndex((b) => b.id === id);
        if (index === -1) return false;
        this.books.splice(index, 1);
        return true;
    }
}