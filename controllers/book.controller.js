
const {BOOKS} = require('../models/book')
exports.getAllBooks = function (req, res)  {
  res.json(BOOKS);
};

exports.getBookById = function(req, res){
  const id = Number(req.params.id);
  const book = BOOKS.find(e => e.id === id);

  if (!book) {
    return res.status(404).json({ error: `Book with id ${id} does not exist` });
  }

  return res.json(BOOKS);
}

exports.createBook = function(req, res) {
  const { title, author } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (!author || author.trim() === "") {
    return res.status(400).json({ error: 'Author is required' });
  }

  const id = BOOKS.length + 1;
  const book = { id, title, author };
  BOOKS.push(book);

  return res.status(201).json({ message: 'Book created successfully', id });
}

exports.deleteBook = function(req, res){
  const id = Number(req.params.id);
  const indexToDelete = BOOKS.findIndex(e => e.id === id);

  if (indexToDelete < 0) {
    return res.status(404).json({ error: `Book with id ${id} does not exist` });
  }

  BOOKS.splice(indexToDelete, 1);
  return res.status(200).json({ message: 'Book deleted successfully' });
}