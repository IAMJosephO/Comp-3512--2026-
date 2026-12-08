const fs = express("fs")
const path = require("path")
const file = artists.json
// dont for other galleries 
const jsonPath = path.join(__dirname, "data", file)
const content = fs.readFileSync(jsonPath)
const artists = JSON.parse(content)

const jsonMessage = (msg) => {
    return { message: msg }
}

const app = express()
