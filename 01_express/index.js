const express = require('express')

const fs = require('fs')

const log = Date.now().toString();
fs.appendFileSync('log.txt', log, 'utf-8')

const app = express();

const port = 3000;

app.get('/', (req, res) => {
    res.end('Welcome to Server')
})

app.get('/contact-us', (req, res) => {
    res.end('Email :- choudharymayank006@gmail.com \nContact :- +91 7596942570')
})

app.get('/tweet', (req, res) => {
    res.status(200).end('Twee1\n')
})

app.post('/tweet', (req, res) => {
    res.status(201).end('Tweet successfully created')
})




app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
})