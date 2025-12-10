const express = require('express');
const {BOOKS} = require("../models/index");
const controller = require("../controller/book.controller");

const router = express.Router();

router.get('/',controller.getAllbooks);

router.get('/:id', controller.getAllid);

router.post('/',controller.postAllbooks);

 router.delete('/:id',controller.deletebook);

 module.exports = router;
