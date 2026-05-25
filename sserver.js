const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.static("public"));

const urlDB = {};

function generateId() {
    return Math.random().toString(36).substring(2, 8);
}

app.post("/shorten", (req, res) => {
    const { url } = req.body;
    const id = generateId();
    urlDB[id] = url;
    res.json({ shortUrl: `http://localhost:3000/${id}` });
});

app.get("/:id", (req, res) => {
    const url = urlDB[req.params.id];
    if (url) {
        return res.redirect(url);
    }
    res.send("Invalid URL");
});

app.listen(3000, () => {
    console.log("Linkey running on http://localhost:3000");
});