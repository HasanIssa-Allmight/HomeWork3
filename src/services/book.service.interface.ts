import { Book , NewBook } from "../model/book";

export interface IBookService {
    getAllBooks(): Book[];
    addBook(book: NewBook): Book;
    deleteBook(id: number): void;
}