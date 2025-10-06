const { error } = require('console');
const express = require('express');


const bookrouter = require('./routes/book.routes');

const {loggermiddleware} = require('./middleware/logger');



const app= express();
const port = 8000;




app.use(express.json());
app.use(loggermiddleware);

app.use('/books',bookrouter);

app.listen(port,()=> console.log(`server running on ${port}`));
