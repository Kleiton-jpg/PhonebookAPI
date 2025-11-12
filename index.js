const morgan = require('morgan')
const express = require('express')
const app = express()
const Phonebook = require('./modules/phonebook')

app.use(express.json())
app.use(morgan('tiny'))

app.get("/", (req, res) => {
    res.send("<h1 style='font-family: sans-serif'>Phonebook API</h1>")
})

app.get("/api/persons", (req, res) => {
    Phonebook.find({}).then(people => {
        res.json(people)
    })
})

app.get("/info", (req, res) => {
    const date = new Date().toString()
    res.send(`<strong>Phonebook has info for ${phonebookNotes.length} people.</strong> <br> ${date}`)
})

app.get("/api/persons/:id", (req, res) => {
   Phonebook.findById(Number(req.params.id))
   .then(response => {
    res.json(response)
   })
   .catch(e => {
    res.status(400).json({error: "Could not find specified note"})
   })
})

app.post("/api/persons", async (req, res) => {
    const body = req.body

    if(!body.name || !body.phone) {
        return res.status(400).json({error: 'invalid username and/or phone number'})
    }

    try {
        const person = new Phonebook({
            name: body.name,
            phone: body.phone
        })

        const savedPerson = await person.save()
        res.status(201).json(savedPerson)
    } catch(e) {
        console.log(e)
        res.status(500).json({error: "failed in saving note"})
    }
})

app.delete("/api/persons/:id", async (req, res) => {
   const { id } = req.params

  const person = await Phonebook.findOne({ id: Number(id) })
  if (!person) {
    return res.status(404).json({ error: 'Could not find specified note' })
  }

  await person.deleteOne()
  res.status(204).end()
})

const port = process.env.SERVER_PORT || 3002
app.listen(port, () => {
    console.log(`Server running: http://localhost:${port}`)
})