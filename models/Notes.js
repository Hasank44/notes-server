const { Schema, model} = require('mongoose');

const noteSchema = new Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true
    },
    note:{
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

const Note = model('Note', noteSchema);
module.exports = Note;