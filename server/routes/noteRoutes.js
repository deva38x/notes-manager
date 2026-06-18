const express = require("express");

const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
    createNote,
    getNotes,
    deleteNote,
    updateNote,
} = require("../controllers/noteController");

router.post("/", protect, createNote);
router.get("/",  protect, getNotes);
router.delete("/:id", protect, deleteNote);
router.put("/:id", protect, updateNote);
module.exports = router;