const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let books = [];
let nextId = 1;

app.get('/', (req, res) => res.redirect('/books'));

app.get('/books', (req, res) => {
  res.render('index', { books });
});

app.post('/books', (req, res) => {
  const { bookName, bookDescription } = req.body;
  if (!bookName) return res.redirect('/books');
  books.push({ id: nextId++, bookName, bookDescription });
  res.redirect('/books');
});

// The edit form is rendered inside the index view now; no separate GET route needed.

app.post('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).send('Not found');
  const { bookName, bookDescription } = req.body;
  book.bookName = bookName || book.bookName;
  book.bookDescription = bookDescription;
  res.redirect('/books');
});

app.post('/books/:id/delete', (req, res) => {
  const id = Number(req.params.id);
  books = books.filter(b => b.id !== id);
  res.redirect('/books');
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
