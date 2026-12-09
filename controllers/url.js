const { nanoid } = require('nanoid');
const Url = require('../models/url');

async function handleGenerateShortUrl(req, res) {
    const body = req.body;

    if (!body.url)
        return res.status(400).json({ error: 'url is required' });

    const shortId = nanoid(7);

    await Url.create({
        shortId: shortId,
        redirectUrl: body.url,
        visitHistory: [],
        createdBy: req.user._id,
    });

    const allUrls = await Url.find({
        createdBy: req.user._id
    });

    return res.render('home', {
        id: shortId,
        urls: allUrls,
    });
}

module.exports = {
    handleGenerateShortUrl,
};