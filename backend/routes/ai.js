const express = require('express');
const router = express.Router();
const { generateReply } = require('../services/aiService');

router.post('/reply', async (req, res) => {
  try {
    const lead = req.body;
    const draft = await generateReply(lead);
    res.json({ draft });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to generate AI reply' });
  }
});

module.exports = router;