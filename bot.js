// bot.js
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');
const token = '8351440115:AAHBP3KSpe8ud5mT84m1b7iUa8e65ly4o04';
const chatFile = path.join(__dirname, 'chatIds.json');

const bot = new TelegramBot(token, { polling: true });

let chatIds = [];
if (fs.existsSync(chatFile)) {
  chatIds = JSON.parse(fs.readFileSync(chatFile));
}

function saveChatIds() {
  fs.writeFileSync(chatFile, JSON.stringify(chatIds, null, 2));
}

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  if (!chatIds.includes(chatId)) {
    chatIds.push(chatId);
    saveChatIds();
    bot.sendMessage(chatId, '✅ You are now subscribed to Git updates!');
  } else {
    bot.sendMessage(chatId, '📡 You are already subscribed.');
  }
});

module.exports = { bot, chatIds };
