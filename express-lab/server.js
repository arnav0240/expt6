import express from "express"
import axios from "axios"

const app = express()
const port = 3000

app.get("/", async (req, res) => {
    try {
        const response = await axios.get("https://v2.jokeapi.dev/joke/Any")
        const joke = response.data

        if (joke.type === "single") {
            res.send(`
                <html>
                <head>
                    <title>Joke App</title>
                </head>
                <body style="font-family: Arial; text-align: center; margin-top: 100px;">
                    <h1>${joke.joke}</h1>
                </body>
                </html>
            `)
        } else {
            res.send(`
                <html>
                <head>
                    <title>Joke App</title>
                </head>
                <body style="font-family: Arial; text-align: center; margin-top: 100px;">
                    <h1>${joke.setup}</h1>
                    <h2>${joke.delivery}</h2>
                </body>
                </html>
            `)
        }
    } catch (error) {
        res.send("Error fetching joke")
    }
})

app.listen(port, () => {
    console.log("Server running on port 3000")
})