


const express = require("express")
const app = express()
const port = 2654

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
  })
})

app.post("/books", (req, res) => {
  res.status(201).json({
    status: true,
    message: "Books created successfully",
  })
})
app.patch("/books", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Books updated successfully",
  })
})
app.put("/books", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Books updated successfully",
  })
})
app.delete("/books", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Books deleted successfully",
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
