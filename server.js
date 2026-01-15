const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
  console.log("hello")
})

app.get('/about',(req,res) => {
res.send('About Us')
})

app.get('/contact',(req,res) => {
res.send('Contact US')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})