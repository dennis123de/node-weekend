const express = require("express")
const { booksData } = require("./data")
const app = express()
const port = 2654
const bodyParser = require("body-parser")

// app.use(bodyParser.json()) either this or
app.use(express.json()) //this

app.get("/", (req, res) => {
  // res.send("Welcome to my api")
  res.status(200).json({
    status: true,
    message: "Welcome to my api",
  })
})

app.get("/books", (req, res) => {
  res.status(200).json({
    status: true,
    message: "fetched books successfully",
    data: booksData,
  })
})

app.get("/book/:book_id", (req, res) => {
  const { book_id } = req.params

  const getSingleBookDetails = booksData.find((el) => el.id === Number(book_id))

  if (getSingleBookDetails === undefined) {
    res.status(400).json({
      status: false,
      message: "Book not found",
    })
    return
  }

  res.status(200).json({
    status: true,
    message: "Fetched successfully",
    data: getSingleBookDetails,
  })
})

app.post("/book", (req, res) => {
  const { name, price, author } = req.body

  if (!name || !price || !author) {
    res.status(401).json({
      status: false,
      message: "All fields are required!",
    })
    return
  }
  const singleBookData = {
    id: booksData.length + 1,
    name: name.trim(),
    price: Number(price),
    author: author.trim(),
  }
  booksData.push(singleBookData)

  res.status(201).json({
    status: true,
    message: "Books created successfully",
  })
})

app.patch("/book", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Books updated successfully",
  })
})

app.put("/book", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Books updated successfully",
  })
})

app.delete("/book/:book_id", (req, res) => {
  const { book_id } = req.params

  const findBookToDelete = booksData.findIndex(
    (data) => data.id === Number(book_id),
  )

  console.log(findBookToDelete)

  if (findBookToDelete === -1) {
    res.status(401).json({
      status: false,
      message: "Book not found",
    })
    return
  }

  const deletedBook = booksData.splice(findBookToDelete, 1)

  res.status(200).json({
    status: true,
    message: "Books deleted successfully",
    data: deletedBook,
  })
})

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: "Seems you got lost!",
  })
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`)
})
