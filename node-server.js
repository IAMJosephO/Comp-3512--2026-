const express = require("express")
const fs = require("fs")
const path = require("path")
const file = "artists.json"
// do for other galleries -- paintings
const jsonPath = path.join(__dirname, "data", file)
const content = fs.readFileSync(jsonPath)
const artists = JSON.parse(content)

const paintingFile = "paintings.json"
const paintingPath = path.join(__dirname, "data", paintingFile)
const paintingContent = fs.readFileSync(paintingPath)
const paintings = JSON.parse(paintingContent)

const galleriesFile = "galleries.json"
const galleriesPath = path.join(__dirname, "data", galleriesFile)
const galleriesContent = fs.readFileSync(galleriesPath)
const galleries = JSON.parse(galleriesContent)

const jsonMessage = (msg) => {
    return { message: msg }
}

const app = express()

app.get("/api/artists", (req, resp) => {
    { resp.json(artists) }
}) // all artists

app.get("/api/artists", (req, resp) => {
    resp.json(artists)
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

app.get("/api/painting", (req, resp) => {
    resp.json(paintings)
})

app.get("/api/painting/:id", (req, resp) => {
    const idToFind = req.params.id
    const matches = paintings.find(obj => obj.paintingID === idToFind)
    // using find because we need just one thing not mutiple; still used to filter even though we discussed this 
    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`Painting's id ${idToFind} is not found`))
    }
})

app.get("/api/painting/gallery/:id", (req, resp) => {
    const galleryId = req.params.galleryID
    const matches = paintings.filter(obj => obj.galleryID === galleryId)

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`The gallery id ${galleryId} is not found`))
    }
})

app.get("/api/painting/artist/:id", (req, resp) => {
    const artistId = req.params.artistID
    const matches = paintings.filter(obj => obj.artistID === artistId)

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`The artist of the painting's id ${artistId} is not found`))
    }
})

app.get("/api/painting/year/:min/:max", (req, resp) => {
    let min = req.params.min
    let max = req.params.max
    const matches = paintings.filter(obj => obj.yearOfWork >= min && obj, yearOfWork <= max)

    if (min > max) {
        let swap = min
        min = max
        max = min
    }

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`No paintings were found from ${min} and ${max}`))
    }

})

app.get("/api/painting/tile/:title", (req, resp) => {
    let text = req.params.text.toLowerCase()
    const matches = paintings.filter(obj => obj.title.toLowerCase.includes(text))

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`No painting have ${text} in the title`))
    }
})

app.get("/api/galleries", (req, resp) => {
    resp.json(galleries)
})

app.get("/api/galleries/:country", (req, resp) => {
    let country = req.params.GalleryCountry.toLowerCase()
    const matches = galleries.filter(obj => obj.GalleryCountry.toLowerCase === country)

    if (matches.length > 0) {
        resp.json(matches)
    } else {
        resp.json(jsonMessage(`${country} was not found in the galleries`))
    }
})