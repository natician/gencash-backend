import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// 🤖 AI Route
app.post('/api/generate', async (req, res) => {
  const { prompt, tool } = req.body;

  let instruction = '';

  if (tool === 'idea') instruction = `Give me a smart way to make money online using ${prompt}`;
  if (tool === 'tiktok') instruction = `Create a viral TikTok script about ${prompt}`;
  if (tool === 'instagram') instruction = `Write an engaging Instagram caption about ${prompt}`;
  if (tool === 'ads') instruction = `Create a high-converting ad copy for ${prompt}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: instruction }]
      })
    });

    const data = await response.json();
    res.json({ result: data.choices?.[0]?.message?.content });

  } catch (error) {
    res.status(500).json({ error: 'AI request failed' });
  }
});

// 💳 Wallet Route
app.get('/api/wallet', (req, res) => {
  res.json({ balance: 3250 });
});

// 🚀 Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
