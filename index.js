const express = require('express');
const app = express();
const port = 3000;
const psth = require('path');

// Body parser (important!)
app.use(express.urlencoded({ extended: true }));

//chat model
const Chat = require('./models/chat.js');

//view engine setup
app.use("Views", express.static(psth.join(__dirname, 'Views')));
app.set('view engine', 'ejs');
app.set('views', psth.join(__dirname, 'Views'));
// public setup
app.use(express.static(psth.join(__dirname, 'public')));

//mongoose setup
const mongoose = require('mongoose');
main().then(() => console.log('Connected to Whatsapp '))  
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/whatsapp');

}

//Index route
app.get('/', async(req, res) => {
   let chats= await Chat.find();
   console.log(chats);
   res.render('index', {chats});
});

//new chat route
app.get('/chats/new', (req, res) => {
  res.render('new');
});
//create chat route
app.post("/chats", async (req, res) => {
    try {
        // Save chat (MongoDB example)
        const { from, to, message } = req.body;
        await Chat.create({ from, to, message, timestamp: new Date() });

        // Redirect to chats page
        res.redirect("/chats");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving chat");
    }
});
//edit chat route
app.post('/chats/edit/:id', async (req, res) => {
    const { id } = req.params;
    const { message } = req.body;
    try {
        await Chat.findByIdAndUpdate(id, { message });
        res.redirect('/chats'); // ya jo page reload karna ho
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating message');
    }
});

//delete chat route
app.post('/chats/delete/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await Chat.findByIdAndDelete(id);
        res.sendStatus(200); // success
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
});



//routes setup
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});