const express = require("express")
const { booksData, usersData } = require("./data")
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

// get all users


app.get("/users", (req, res) => {
  res.status(200).json({
    status: true,
    message: "fetched users successfully",
    data: usersData,
  })
})

// get single user details
app.get("/user/:user_id", (req, res) => {
  const user_id = req.params.user_id
  const getSingleUserDetails = usersData.find((el) => el.id === Number(user_id))

  if (getSingleUserDetails === undefined) {
    res.status(400).json({
      status: false,  
      message: "User not found",
    })
    return
  }

  res.status(200).json({
    status: true,
    message: "Fetched user details successfully",
    data: getSingleUserDetails,
  })
})

// add new user
app.post("/add-user", (req, res) => {
  const { name, email, password} = req.body

  if (!name || !email || !password) {
    res.status(401).json({
      status: false,
      message: "All fields are required!",
    })
    return
  }
  const singleUserData = {
    id: usersData.length + 1,
    name: name.trim(),
    email: email.trim(),
    password: password.trim(),
  }
  usersData.push(singleUserData)

  res.status(201).json({
    status: true,
    message: "User created successfully",
    usersData,
    data: singleUserData,
  })
})

// UPDATE USER DETAILS
app.patch("/update-user/:user_id", (req, res) => {
  const { user_id } = req.params
  const { name, email, password} = req.body
  const findUserToUpdate = usersData.findIndex(
    (data) => data.id === Number(user_id),
  )
  if (findUserToUpdate === -1) {
    res.status(401).json({
      status: false,
      message: "User not found",
    })
    return
  } 
 usersData[findUserToUpdate].username = name
  usersData[findUserToUpdate].email = email
  usersData[findUserToUpdate].password = password
  res.status(200).json({
    status: true,
    message: "User details updated successfully",
    usersData,
    data: usersData[findUserToUpdate],
  })
})
// DELETE USER
app.delete("/delete-user/:user_id", (req, res) => {
  const { user_id } = req.params   
  const findUserToDelete = usersData.findIndex(
    (data) => data.id === Number(user_id),
  ) 
  if (findUserToDelete === -1) {
    res.status(401).json({
      status: false,  
      message: "User not found",
    })
    return    
  }
  const deletedUser = usersData.splice(findUserToDelete, 1)
  res.status(200).json({
    status: true,
    message: "User deleted successfully",
    data: deletedUser,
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
