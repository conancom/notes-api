const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// In-memory data store
let notes = [];
let idCounter = 1;

// Create a new note
app.post('/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }
    const newNote = { id: idCounter++, title, content };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// Retrieve all notes
app.get('/notes', (req, res) => {
    res.json(notes);
});

// Retrieve a specific note by ID
app.get('/notes/:id', (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if (!note) {
        return res.status(404).json({ error: 'Note not found' });
    }
    res.json(note);
});

// Update a note
app.put('/notes/:id', (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if (!note) {
        return res.status(404).json({ error: 'Note not found' });
    }
    const { title, content } = req.body;
    if (title) note.title = title;
    if (content) note.content = content;
    res.json(note);
});

// Delete a note
app.delete('/notes/:id', (req, res) => {
    const noteIndex = notes.findIndex(n => n.id === parseInt(req.params.id));
    if (noteIndex === -1) {
        return res.status(404).json({ error: 'Note not found' });
    }
    const deletedNote = notes.splice(noteIndex, 1);
    res.json(deletedNote[0]);
});

// Start server
app.listen(port, () => {
    console.log(`Notes API running at http://localhost:${port}`);
});
