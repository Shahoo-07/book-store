const {BOOKS} = require('../models/book');


exports.getAllbooks = function(req, res)
    {
        res.json(BOOKS)
    };

exports.getAllid = function(req,res)
    {
        const id = Number(req.params.id);  // stricter than parseInt

    if (isNaN(id)) {
        return res.status(400).json({ error: "id must be of type number" });
    }

    const book = BOOKS.find((e) => e.id === id);

    if (!book) {
        return res
            .status(404)
            .json({ error: `book with id ${id} does not exist` });
    }

    return res.json(book);
    }

exports.postAllbooks = function(req,res){

    const {author ,title} = req.body;
    if(!title || title=== '') return res.status(400).json({error: `no title given`})

    if(!author || author === '') return res.status(400).json({error: `no author given`})

    const id = BOOKS.length+1;

    const book ={id,title,author};
    BOOKS.push(book);

    return res.json({message : 'book created ',id});
 }

 exports.deletebook = function(req,res)
 {
    const id= parseInt(req.params.id);

    if(isNaN(id)) return res.status(400).json({error: `id must be of type number`});

    const indextodelete = BOOKS.findIndex((e) => e.id === id);
    if(indextodelete < 0)
        return res
            .status(404)
            .json({ error: `book with id ${id} does not exist` });
    
    books.splice(indextodelete,1); //the number tells how many elements to delete so if 2 then the current and next element is deleted , so only 1 sould be here 

    return res.json({message : 'book deleted ',id});
 }


    
