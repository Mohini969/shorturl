const shortId = require("shortid");
const URL = require("../models/url");

async function handleGenerateNewShortUrl(req, res) {
    const body = req.body;

    if (!body.url) return res.status(404).json({ error: 'url is required' });

    const shortID = shortId.generate();

    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [], // ✅ fixed spelling
    });

    return res.json({ id: shortID });
}

async function handleGetAnalytics(req, res) {
    const shortID = req.params.shortId;

    const result = await URL.findOne({ shortId: shortID });

    if (!result) return res.status(404).json({ error: 'Short URL not found' });

    return res.json({
        totalClicks: result.visitHistory.length, // ✅ fixed spelling
        analytics: result.visitHistory,
    });
}

module.exports = {
    handleGenerateNewShortUrl,
    handleGetAnalytics,
};
