const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

/* --------------------ADS ROUTE */

router.get("/googleAds", (req, res) => {
  res.render("Ads/googleAds.ejs");
});

router.get("/socialMedia", (req, res) => {
  res.render("Ads/socialMedia.ejs");
});

router.get("/ekartAmazon", (req, res) => {
  res.render("Ads/ekartAmazon.ejs");  
});

router.get("/email", (req, res) => {
  res.render("Ads/email.ejs");
});

router.get("/webDev", (req, res) => {
  res.render("Ads/webDev.ejs");
});

router.get("/content", (req, res) => {
  res.render("Ads/content.ejs");
});

module.exports = router;