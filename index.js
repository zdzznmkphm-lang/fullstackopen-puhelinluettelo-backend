const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(express.json())
app.use(morgan(':method :url :status :response-time :body'))
app.use(express.static('dist'))

morgan.token('body', function (req, res) {
    return JSON.stringify(req.body)
})

app.get('/api/persons', (request, response) => {
    response.json(persons)
})

app.get('/info', (request, response) => {
    const date = new Date()
    response.send(`<h1>Puhelinluettelo sisältää ${persons.length} henkilöä</h1> ${date}`)
})

app.get('/api/persons/:id', (request, response) => {
    const id = Number(request.params.id)
    const person = persons.find(person => person.id === id)

    if (person) {
        response.json(person)
    } else {
        response.status(404).end()
    }
})

app.delete('/api/persons/:id', (request, response) => {
    const id = Number(request.params.id)
    persons = persons.filter(person => person.id !== id)
    response.status(204).end()
})

app.post('/api/persons', (request, response) => {
    const body = request.body
    
    if (!body.nimi) {
        return response.status(400).json({error: 'nimi puuttuu'})
    }
    if (!body.numero) {
        return response.status(400).json({error: 'puhelinnumero puuttuu'})
    }
    let existingPerson = persons.find(person => person.nimi === body.nimi)
        if (existingPerson) {
            return response.status(400).json({error: 'nimi on jo käytössä'})
        }
    
    const id = Math.floor(Math.random() * 1000000)
    let person = {
        id: id,
        nimi: body.nimi,
        numero: body.numero 
    }
    persons.push(person)
    response.json(person)
})

let persons = [
    {
        id: 1,
        nimi: "Arto Hellas",
        numero: "040-123456"
    },
    {
        id: 2,
        nimi: "Ada Lovelace",
        numero: "39-44-5323523"
    },
    {
        id: 3,
        nimi: "Dan Abramov",
        numero: "12-43-234345"
    },
    {
        id: 4,
        nimi: "Mary Poppendieck",
        numero: "39-23-6423122"
    }
]

const PORT = 3001
app.listen(PORT, () => {
    console.log(`Serveri käynnissä portissa ${PORT}`)
})