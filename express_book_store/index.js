const express = require('express')
const fs = require('fs')
const app = express()
const port = 8000

// Middleware (Plugin)
app.use(express.json()) // Gives access to the body as a JSON

app.use((req, res, next)=> {
    const log = `\n[${Date.now()}] ${req.method} ${req.path}`
    fs.appendFileSync('log.txt', log, 'utf-8')
    next();
})

// GET POST / Any Request - This middleware will run on '/books' route
app.use('/books', (req, res, next) => {
    next()
})

// doesn't forward the req with next function
app.use((req, res, next)=> {
    console.log('I am middleware A')
    console.log('Pls forward the request to route/middleware with next function')
    next()
})


// In memory db.. 
const books = [
     { id: 1, title: 'Book One', author: 'Author One' },
     { id: 2, title: 'Book Two', author: 'Author Two' },
   ];

app.get('/books', (req, res) => {
    res.status(200).json(books)
})

app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id)

    if (isNaN(id)) return res.status(400).json({error: "Id must be of type number"})


    const book = books.find((e) => e.id === id)

    if(!book) return res.status(404).json({error :  `Book with id ${id} doesn't exist`})

    else return res.status(200).json(book)
})

app.post('/books', (req, res) => {
    const {title, author} = req.body;

    if(!title || title === '') return res.status(400).json({error: 'Title is required'})
    if(!author || author === '') return res.status(400).json({error: 'Author is required'})
    
    const id = books.length + 1;
    const book = {id, title, author}
    books.push(book)

    return res.status(201).json({message: "Book created success", id})
}) 

app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id)

    if(isNaN(id)) return res.status(400).json({error: "Id must be of type number"})
    
    const indexToDelete = books.find((e) => e.id === id)

    books.splice(indexToDelete, 1)

    res.status(200).json({message: "Book deleted successfully"})
})


app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
})