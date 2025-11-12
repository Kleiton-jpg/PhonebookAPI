require('dotenv').config()
const mongoose = require('mongoose')

const url = process.env.MONGO_URI

mongoose.set('strictQuery', false);

mongoose.connect(url)
.then(response => {
    console.log('Database connected successfully')
})
.catch(e => {
    console.log('Failed to connect into the Database:', e.message)
});

const phonebookSchema = new mongoose.Schema({
    id: Number,
    name: String,
    phone: String
})

phonebookSchema.set('toJSON', {
    transform: (document, returnedObject) => {
      returnedObject.id = returnedObject.id
        delete returnedObject._id
        delete returnedObject.__v
    }
})

phonebookSchema.pre('save', async function (next) {
  if (this.isNew) { // só gera se for um novo documento
    const Person = mongoose.model('Phonebook', phonebookSchema)
    const lastPerson = await Person.findOne().sort({ id: -1 }) // pega a última pelo maior id
    this.id = lastPerson ? lastPerson.id + 1 : 1
  }
  next()
})

module.exports = mongoose.model('Phonebook', phonebookSchema)