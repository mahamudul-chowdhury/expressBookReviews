const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

public_users.post("/register", (req,res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({"username": username, "password": password});
      return res.status(200).json({message: "User successfully registered. Now you can login"});
    } else {
      return res.status(404).json({message: "User already exists!"});
    }
  }
  return res.status(404).json({message: "Unable to register user."});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(JSON.stringify(books[isbn], null, 4));
  } else {
    res.status(404).json({message: `Book with ISBN ${isbn} not found.`});
  }
});

// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  const author = req.params.author;
  let filteredBooks = {};
  Object.keys(books).forEach((key) => {
    if (books[key].author === author) {
      filteredBooks[key] = books[key];
    }
  });
  res.send(JSON.stringify(filteredBooks, null, 4));
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  const title = req.params.title;
  let filteredBooks = {};
  Object.keys(books).forEach((key) => {
    if (books[key].title === title) {
      filteredBooks[key] = books[key];
    }
  });
  res.send(JSON.stringify(filteredBooks, null, 4));
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    const reviews = books[isbn].reviews;
    if (Object.keys(reviews).length > 0) {
      res.send(JSON.stringify(reviews, null, 4));
    } else {
      res.status(200).json({message: "No reviews found for this book."});
    }
  } else {
    res.status(404).json({message: `Book with ISBN ${isbn} not found.`});
  }
});

// Task 10: Get the list of books available in the shop using Promise callbacks with Axios
const getAllBooksWithPromises = () => {
  axios.get('http://localhost:5000/')
    .then((response) => {
      console.log("List of books (Promise callbacks):");
      console.log(JSON.stringify(response.data, null, 4));
    })
    .catch((error) => {
      console.error("Error getting the list of books:", error.message);
    });
};

// Task 11: Get book details based on ISBN using async-await with Axios
const getBookByISBNWithAsyncAwait = async (isbn) => {
  try {
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    console.log(`Book details for ISBN ${isbn} (async-await):`);
    console.log(JSON.stringify(response.data, null, 4));
  } catch (error) {
    console.error("Error getting book details by ISBN:", error.message);
  }
};

// Task 12: Get book details based on Author using Promise callbacks with Axios
const getBooksByAuthorWithPromises = (author) => {
  axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`)
    .then((response) => {
      console.log(`Books by author ${author} (Promise callbacks):`);
      console.log(JSON.stringify(response.data, null, 4));
    })
    .catch((error) => {
      console.error("Error getting book details by author:", error.message);
    });
};

// Task 13: Get book details based on Title using async-await with Axios
const getBooksByTitleWithAsyncAwait = async (title) => {
  try {
    const response = await axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`);
    console.log(`Books with title ${title} (async-await):`);
    console.log(JSON.stringify(response.data, null, 4));
  } catch (error) {
    console.error("Error getting book details by title:", error.message);
  }
};

module.exports.general = public_users;
