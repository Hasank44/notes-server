const Note = require('../models/Notes');

exports.noteGetController = async (req, res) => {
    const notes = await Note.find({});
    try {
        if(notes.length >= 1){
            res.status(200).json({
                message: 'View All Notes',
                notes
            });
        }else{
            res.status(404).json({
                message: 'Notes not found'
            });
        };
    } catch (error) {
        res.status(500).json({
            message: 'Note get failed'
            });
    };
};

exports.notePostController = async(req, res) => {
    const noteData = req.body;
    try {
        let note = new Note(noteData);
        await note.save();
        res.status(200).json({
            message: 'Note Added Successfull',
            note
            });
    } catch (error) {
        res.status(500).json(
                {message: 'Note Add failed',
                 error
            });
    };

};

exports.noteOneGetController = async ( req, res ) =>{
    const { id } = await req.params;
    try {
        const finded = await Note.findOne({_id:id});
        if(finded){
            res.status(200).json({
                message: 'View Get One Note',
                finded
            });
        } else{
            res.status(404).json({
                message: 'Node One Not Found'
            });
        };
    } catch (error) {
        res.status(500).json(
                {message: 'Note Add failed',
                 error
            });
    };
};

exports.noteUpdateController = async ( req, res ) =>{
    const { id } = await req.params;
    const { title, description, note } = await req.body;
    try {
        const updated = await Note.findOneAndUpdate({
        _id: id
        },{ $set:{
            title, description, note
        }},
        {new: true});
        if(updated){
            res.status(200).json({
                message:'Note Update Success',
                updated
            });
        } else{
            res.status(404).json({
                message:'Note Update Failed'
            });
        };
        
    } catch (error) {
        res.status(500).json({
            message: 'Note Update Failed',
            error
        })
    };
};

exports.noteDeleteContoller = async ( req, res ) =>{
    const { id } = req.params;
    try {
       const deleted = await Note.findOneAndDelete({ _id:id});
        if(deleted){
            res.status(200).json({
                message:'Note Delete Successfull'
            });
        }else{
            res.status(404).json({
                message:'Note Not Found'
            })
        };
    } catch (error) {
        res.status(500).json({
            message:'Note Delete Failed'
        });
    };
};