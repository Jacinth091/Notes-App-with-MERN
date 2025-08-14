import Notes from '../Models/Note.js';

export const getAllNotes =async (req,res) => {
  try {
    const notes = await Notes.find();
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const createNote = (req,res) => {
  res.status(201).send("Note created successfully!");
}

export const updateNote = (req,res) => {
  res.status(200).send("Note updated succesfully!");
}

export const deleteNote = (req,res) => {
  res.status(200).send("Note deleted succesfully!");
}

