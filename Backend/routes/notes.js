const express = require('express');
const router = express.Router();
var fetchuser = require('../middleware/fetchuser');
const Note = require('../models/Note');
const { body, validationResult } = require('express-validator');

//route-1
router.get('/fetchallnotes', fetchuser, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id });
   return  res.json(notes);

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server error occured");
  }

  res.json([])
})

//route-2
router.post('/addnote', fetchuser, [
  body('title', 'enter valid title').isLength({ min: 3 }),
  body('description', 'description must be at least 5 character').isLength({ min: 5 }),
], async (req, res) => {

  try {

    const { title, description, tag } = req.body;

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const note = new Note({
      title, description, tag, user: req.user.id
    })
    const savedNote = await note.save()

    res.json(savedNote)

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server error occured");
  }
})

//route-3
router.put('/updatenote/:id', fetchuser, [
  body('title', 'enter valid title').isLength({ min: 3 }),
  body('description', 'description must be at least 5 character').isLength({ min: 5 }),
], async (req, res) => {

  const { title, description, tag } = req.body;

  try {

    const newNote = {};
    if (title) { newNote.title = title };
    if (description) { newNote.description = description };
    if (tag) { newNote.tag = tag };

    let note = await Note.findById(req.params.id);
    if (!note) { return res.status(404).send("not found") };

    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("not allowed");
    }

    note = await Note.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true });
res.json(note);   // ✅ instead of { note }


  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server error occured");
  }
})

//route-4
router.delete('/deletenote/:id', fetchuser, async (req, res) => {

  try {


    let note = await Note.findById(req.params.id);
    if (!note) { return res.status(404).send("not found") }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).send("not allowed");
    }

    note = await Note.findByIdAndDelete(req.params.id)
    res.json({ "Success": "Note has been Deleted", note: note });

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server error occured");
  }

})


module.exports = router