const Book = require("../models/Books");

exports.createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getBooks = async (req, res) => {
  const books = await Book.find()
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy");

  res.json(books);
};

exports.getBook = async (req, res) => {
  const book = await Book.findById(req.params.id)
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy");

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.json(book);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(book);
};

exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);

  res.json({
    message: "Book deleted"
  });
};

exports.borrowBook = async (req, res) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    if (book.status === "OUT") {
      return res.status(400).json({
        message: "Book already borrowed"
      });
    }

    book.status = "OUT";
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;

    await book.save();

    res.json({
      message: "Book borrowed successfully",
      book
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    if (book.status === "IN") {
      return res.status(400).json({
        message: "Book already returned"
      });
    }

    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();

    res.json({
      message: "Book returned successfully",
      book
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};