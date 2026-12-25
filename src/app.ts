import express from 'express';
import { InMemoryBookRepository } from './repositories/in-memory-book.repository';
import { BookService } from './services/book.service';
import { BookController } from './controllers/book.controller';

const repositories = new InMemoryBookRepository();
const service = new BookService(repositories);
const controller = new BookController(service);

const app = express();
app.use(express.json());
app.use('/api/book' , controller.routes());

const PORT = 3000;

app.listen(PORT , (err)=>{
    if(err){
        console.log("error connected");
    }
    else{
        console.log('server connected successfully...');
    }
});