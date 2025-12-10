const booksTable = require('../models/book.model');
const db = require("../db");
const {eq} = require('drizzle-orm');


exports.getAllbooks = async function(req, res)
    {
        const books = await db.select().from(booksTable);
        return res.json(books);
    };

exports.getAllid = async function(req,res)
    {
        const id = req.params.id;  // stricter than parseInt
        
        const book = await  db.select().from(booksTable).where(table=>eq(table.id,id)).limit(1);

    if (!book) {
        return res
            .status(404)
            .json({ error: `book with id ${id} does not exist` });
    }

    return res.json(book);
    }

exports.postAllbooks = async function(req,res){

    const {title,description,authorID } = req.body;
    if(!title || title=== '') return res.status(400).json({error: `no title given`})

    const [result] = await db
    .insert(booksTable)
    .values({
        title,
        authorID,
        description,

    })
    .returning({
        id: booksTable.id,
    })


    return res.json({message : 'book created ',id: result.id});
 }

 exports.deletebook = async function(req,res)
 {
    const id= req.params.id;

    await db.delete(booksTable).where(eq(booksTable.id,id));

    return res.json({message : 'book deleted '});
 }


    
