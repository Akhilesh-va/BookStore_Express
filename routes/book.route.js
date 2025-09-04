const express = require('express')
const router = express.Router()
const controller =require('../controllers/book.controller');
const { BOOKS } = require('../models/book');

router.get('/',controller.getAllBooks)

router.get('/:id', controller.getBookById);

router.post('/', controller.createBook);

router.delete('/:id', controller.deleteBook);

module.exports= router;