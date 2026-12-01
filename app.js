const {books} = require('./books.js');
const express = require('express');
const app = express(); 
let nextID=2;

app.get('/books', (req,res) => {res.send(books);});
app.get('/books/:id', (req,res) => 
    {
    for (let i = 0; i < books.length; i++) 
    {
        if (books[i].id==req.params.id) 
        {
            return res.send(books[i]);
        }
    }
    return res.status(404).send("Book not found");
    }
);
app.post('/books', (req,res) => 
    {
        const{title, author}= req.body;
        if (!title || !author)
        {return res.status(400).send("Title and author are required");}
        const newBook = 
        {
            id: nextID,
            title: title,
            author: author,            
        }
        nextID++;
        books.push(newBook);
        return res.status(201).send(newBook);
    }
);
app.delete('/books/:id', (req,res) =>
    {
        for (let i = 0; i < books.length; i++) {
        if (books[i].id == req.params.id) {
            books.splice(i, 1);
            return res.status(200).send("Book deleted");
        }
    }
    return res.status(404).send("Book not found");
    }
);

app.listen(5000, () => {
    console.log("Server listening on port 5000");
});