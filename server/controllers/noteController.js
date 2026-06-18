const Note = require("../models/Note");

const createNote = async (req, res) => {

    try {

        const { title, content ,category} = req.body;

        const note = await Note.create({
            title,
            content,
            category,
            user: req.user._id,
        });

        res.status(201).json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });

    }
    };



    const getNotes = async (req,res) => {
        try {
            const notes = await Note.find({ user: req.user._id });
            res.status(200).json(notes);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

     const deleteNote = async (req,res) => {
        try {
            const note = await Note.findByIdAndDelete(req.params.id);

            if (!note){
                return res.status(404).json({
                    message:"note not found ",
                });
            }
            res.status(200).json({
                message : "note deleted successfully",
            });
        } catch(error){
            res.status(500).json({
                message: error.message,
            });
        }
    };
       const updateNote = async (req,res) =>{
           try {
             const {title,content,category}= req.body;
             const note = await Note.findByIdAndUpdate(
                req.params.id,
                {
                    title,
                    content,
                    category,
                },
                {
                    new : true,
                }
             );
             if (!note){
                return res.status(404).json({messages :"note is not found",});
             }
             return res.status(200).json(note);
            }catch(error){
                res.status(500).json({
                    message: error.message,
                });
            }
           };
       
        
        
     
module.exports = {
    createNote,
    getNotes,
    deleteNote,
    updateNote,
};