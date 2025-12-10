const express = require("express");
const authorTable = require('../models/author.model');
const booksTable = require('../models/book.model');
const db = require('../db/index');
const { json } = require("stream/consumers");
const {eq}= require('drizzle-orm');
const { error } = require("console");
const { Result } = require("pg");

const router = express.Router();

router.get("/",async(req,res) =>{
    const authors = await db.select().from(authorTable);
    return res.json(authors);
});

router.get("/:id", async(req,res)=>{
    const [author] = await db.select().from(authorTable).where(eq(authorTable.id,req.params.id));

    if(!author){
        return res.status(404).json({error: 'Author with ID ${req.params.id} does not exits'})
    }
    return res.json(author);
})

router.post('/',async (req,res)=>{
    const { firstName, lastName, email} =   req.body;
    const [result] = await db.insert(authorTable).values({firstName ,lastName, email}).returning({id: authorTable.id});

    return res.json({message: "author created ", id: result.id});
});

router.get("/:id/books",async(req,res)=>{

    const books = await db.select().from(booksTable).where(eq(booksTable.authorID,req.params.id));

    return res.json(books);
})
module.exports = router;
 


