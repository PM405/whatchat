const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true,
        
    },
    timestamp: {
        type: Date,
        default: Date.now // default to current date and time
    }
});

const Chat = mongoose.model('Chat', chatSchema);
module.exports = Chat;