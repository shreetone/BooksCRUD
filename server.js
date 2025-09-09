const express = require('express');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => res.send('Hello World!'));

const books = [{
    id: 1,
    title: "Full Stack Development",
    auther: "Wisdom Sprout",
    price: 100,
    version: "1.0.0"
}]

app.get('/getAllBooks', (req, res) => {
    res.status(200).send({ books: books });
})

app.get('/getBookById/:ID', (req, res) => {
    console.log(req.params.ID);
    const ID = req.params.ID;
    const index = books.findIndex((b) => b.id == ID);

    if (index == -1) {
        res.status(400).send({ message: "Book Not Found", success: false });
    } else {
        const book = books.find((b) => b.id == ID);
        res.status(200).send({ book: book, success: true });
    }
})

app.post('/createBook', (req, res) => {
    console.log(req.body);
    newBook = {
        id:Date.now(),
        title:req.body.title,
        auther:req.body.auther,
        price:req.body.price,
        version:req.body.version
    }
    books.push(newBook);
    res.status(200).send({ message: "Book Created Successfully", book:newBook});
})

app.delete('/deleteBook/:ID', (req, res) => {
    const ID = req.params.ID;
    const index = books.findIndex((b) => b.id == ID);
    if (index == -1) {
        res.status(400).send({ message: "Book Not Found", success: false });
    } else {
        books.splice(index, 1);
        res.status(200).send({ message: "Book Deleted Successfully", success: true });
    }
})

app.put('/updateBook/:ID', (req, res) => {
    ID=req.params.ID;
    const index = books.findIndex((b) => b.id == ID);

    if (index == -1) {
        res.status(400).send({ message: "Book Not Found", success: false });
    } else {
        books[index].price=req.body.price || books[index].price;
        res.status(200).send({ message: "Book Updated Successfully"}); 
    }
})  





app.listen(port, () => console.log(`Example app listening on port ${port}!`));


// https://localhost:5000/getAllBooks
// https://localhost:5000/getBookById/1