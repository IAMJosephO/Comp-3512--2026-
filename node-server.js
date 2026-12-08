const express = require("express")
const fs = require("fs")
const path = require("path")
const file = "artists.json"
// do for other galleries 
const jsonPath = path.join(__dirname, "data", file)
const content = fs.readFileSync(jsonPath)
const artists = JSON.parse(content)

const jsonMessage = (msg) => {
    return { message: msg }
}

const app = express()

app.get("/api/artists", (req, resp) => {
    { resp.json(artists) }
}) // all artists

app.get("/api/artists/:id", (req, resp) => {
    const idToFind = req.params.id
    const matches = artists.filter(obj => idToFind === obj.ArtistID)

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`Artist ${idToFind} not found`))
    }
})

app.get("/api/artists/:country", (req, resp) => {
    const country = req.params.country.toLowerCase()
    const matches = artists.filter(obj => obj.Nationality.toLowerCase() === country)

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`No artist found from ${country}`))
    }
})

app.get("/api/artists/year/:min/:max/:country", (req, resp) => {
    const country = req.params.country.toLowerCase()
    let min = req.params.min
    let max = req.params.max
    const matches = artists.filter(obj => obj.Nationality.toLowerCase() === country)

    if (matches.length > 0) {
        resp.json(matches)

    } else {
        resp.json(jsonMessage(`No artists found from ${country}'s ${min} and ${max}`))
    }

    if (min > max) {
        let swap = min // here want to see if the min is greater than the max, and swap it into the max into another variabe making the old max the new min
        min = max
        max = swap
    }
})