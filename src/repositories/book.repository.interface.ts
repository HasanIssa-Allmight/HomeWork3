import { Book , NewBook } from "../model/book";

export interface IBookRepository {
    findAll(): Book[];
    save(book: NewBook): Book;
    deleteById(id: number): boolean;
}