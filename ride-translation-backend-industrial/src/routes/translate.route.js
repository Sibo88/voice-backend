const express = require("express");
const router = express.Router();

const translateText = require("../services/translate.service");

router.post("/text", async (req, res) => {
  const { text, sourceLang, targetLang } = req.body;

  if (!text || !sourceLang || !targetLang) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const translated = await translateText(text, sourceLang, targetLang); // ✅ await here

    res.json({
      originalText: text,
      translatedText: translated,
      sourceLang,
      targetLang
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Translation failed" });
  }
});

module.exports = router;
