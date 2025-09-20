const mongoose = require('mongoose');

const Chat = require('./models/chat.js');

main()
.then(() => console.log('Connected to Whatsapp '))
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://localhost:27017/whatsapp');

}

 let  allChat=[
    { 
        from: 'Alice', 
          to: 'Bob', 
      message: 'Hello Bob!'
  },
    { 
        from: 'Bob', 
          to: 'Alice', 
      message: 'Hi Alice!'
  },
  {
    from: 'Alice', 
      to: 'Bob', 
  message: 'How are you?'
  },
  {
    from: 'Bob', 
      to: 'Alice', 
  message: 'I am good, thanks!'
  },
  {
    from: 'Alice',
        to: 'Bob',  
    message: 'Great to hear!'
  }

];

Chat.insertMany(allChat)
.then(() => {
    console.log('Data inserted');

})
.catch(err => {
    console.log(err);
});
