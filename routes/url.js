// const express=require("express");
// const { handleGenerateNewShortUrl, handleGetAnalytics } = require("../controllers/url");

// const router = express.Router();

// router.post('/', handleGenerateNewShortUrl);

// router.get('/analytice/:shortId', handleGetAnalytics);

// module.exports= router;







const express = require("express");
const {
  handleGenerateNewShortUrl,
  handleGetAnalytics,
} = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNewShortUrl);

router.get("/analytics/:shortId", handleGetAnalytics); // ✅ typo fixed

module.exports = router;
