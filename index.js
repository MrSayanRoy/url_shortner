const path = require('path');
const express = require("express");
const { connectToMongoDB } = require("./connect");
const urlRoute = require("./routes/url");

const URL = require("./models/url");

const app = express();
const PORT = 3000;

// MongoDB Connection
connectToMongoDB("mongodb://localhost:27017/short-url")
    .then(() => console.log("MongoDB connected"));

app.set("view engine", "ejs");
app.set('views', path.resolve("./views"));

// Middleware
app.use(express.json());

app.get('/test', async (req, res) => {
    const allUrls = await URL.find({});
    return res.render('home', {
        urls: allUrls,
    });
});

// Routes
app.use("/url", urlRoute);

// Redirect Route
app.get("/url/:shortId", async (req, res) => {

    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        {
            shortId,
        },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        }
    );

    if (!entry) {
        return res.status(404).send("URL not found");
    }

    res.redirect(entry.redirectUrl);

}); // IMPORTANT: Close the route here!

// Start Server
app.listen(PORT, () => {
    console.log(`Server Started at PORT:${PORT}`);
});
