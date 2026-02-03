const express = require('express')
const fs = require('fs')
const { Agent } = require('http')
const route = express.Router()

route.get('/users', (req, res) => {
	let usersData = fs.readFileSync('./database/users.json', 'utf-8')
	usersData = usersData ? JSON.parse(usersData) : []
	res.json(usersData)
})

route.post('/users', (req, res) => {
	let usersData = fs.readFileSync('./database/users.json', 'utf-8')
	usersData = usersData ? JSON.parse(usersData) : []
    let body = req.body
    const newData = {
        name: body.name,
        age: body.age
    }

    usersData.push(newData)
    fs.writeFileSync("./database/users.json", JSON.stringify(usersData, null, 4))

    res.json({
        message: "Success",
        data: newData
    })
})

module.exports = route
