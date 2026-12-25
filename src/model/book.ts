export interface Book {
    id: Number;
    title: String;
    author: string;
    isbn: string;
    publishedYear: number;
}

export type NewBook = Omit<Book , "id">;