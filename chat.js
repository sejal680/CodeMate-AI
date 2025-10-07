const express = require('express');
const router = express.Router();
const { Configuration, OpenAIApi } = require('openai');

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) console.warn('OPENAI_API_KEY not set — the chat endpoint will fail.');

const config = new Configuration({ apiKey });
const client = new OpenAIApi(config);

// POST /api/chat
// body: { prompt: string, language?: string }
router.post('/', async (req, res) => {
  try {
    const { prompt, language = 'javascript' } = req.body;
    if (!prompt || typeof prompt !== 'string') return res.status(400).json({ ok:false, error: 'prompt required' });

    // Compose system and user messages for a coding assistant
    const system = { role: 'system', content: 'You are CodeMate — an expert coding assistant. Provide concise, runnable code snippets or debugging help. Keep explanations short.' };
    const user = { role: 'user', content: `Language: ${language}\n\n${prompt}` };

    const completion = await client.createChatCompletion({
      model: 'gpt-4o-mini', // change to a model you have access to
      messages: [system, user],
      temperature: 0.2,
      max_tokens: 800,
    });

    const text = completion.data.choices?.[0]?.message?.content || '';
    res.json({ ok:true, text });
  } catch (err) {
    console.error('OpenAI error', err?.response?.data || err.message);
    res.status(500).json({ ok:false, error: err.message || 'OpenAI request failed' });
  }
});

module.exports = router;
