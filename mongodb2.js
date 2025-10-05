const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')

const app = express()
app.use(bodyParser.json())

mongoose.connect('mongodb://127.0.0.1:27017/studentDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err))

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    course: { type: String, required: true }
})

const Student = mongoose.model('Student', studentSchema)

app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body)
        await student.save()
        res.status(201).json(student)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

app.get('/students', async (req, res) => {
    try {
        const students = await Student.find()
        res.json(students)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!student) return res.status(404).json({ error: "Student not found" })
        res.json(student)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id)
        if (!student) return res.status(404).json({ error: "Student not found" })
        res.json({ message: "Student deleted successfully" })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.listen(3000, () => console.log("Server running on http://localhost:3000"))
