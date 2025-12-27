const express = require("express");
const router = express.Router();

const speechToText = require("../services/speech.service");
const translateText = require("../services/translate.service");

router.post("/speech", async (req, res) => {
  const { audioBase64, sourceLang, targetLang } = req.body;

  if (!audioBase64 || !sourceLang || !targetLang) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    // 🎙️ Speech → Text
    const text = await speechToText(audioBase64, sourceLang);

    // 🌍 Text → Translation
    const translated = await translateText(text, sourceLang, targetLang);

    res.json({
      originalText: text,
      translatedText: translated,
      sourceLang,
      targetLang
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Speech translation failed" });
  }
});

module.exports = router;

