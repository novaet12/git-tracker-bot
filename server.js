// server.js
const express = require('express');
const bodyParser = require('body-parser');
const { bot, chatIds } = require('./bot');

const app = express();
app.use(bodyParser.json());

app.post('/github-webhook', (req, res) => {
  const event = req.body;
  const repo = event.repository?.full_name;
  const pusher = event.pusher?.name;
  const commits = event.commits?.map(c => `- ${c.message}`).join('\n');

  if (repo && commits) {
    const message = `📦 *New Push to ${repo}*\n👤 By: ${pusher}\n📝 Commits:\n${commits}`;
    chatIds.forEach(id => {
      bot.sendMessage(id, message, { parse_mode: 'Markdown' });
    });
  }

  res.sendStatus(200);
});

app.listen(3000, () => console.log('🚀 Webhook server running on port 3000'));
