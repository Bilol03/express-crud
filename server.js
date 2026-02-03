const express = require('express')
const userRoute = require('./routes/users.js')
const app = express()

app.use(express.json())
// MVC ==> Model View Controller
app.use(userRoute)


app.listen(3000, () => {
    console.log(3000)
})