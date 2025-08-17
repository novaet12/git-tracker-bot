# 📦 Git Tracker Telegram Bot

A lightweight Node.js bot that sends real-time GitHub repository updates (commits, pushes) to Telegram users. Built with `node-telegram-bot-api` and `Express`, this bot allows anyone to subscribe and receive Git activity notifications directly in their Telegram chat.

---

## 🚀 Features

- ✅ Telegram `/start` command to subscribe
- 📡 GitHub webhook integration for push events
- 📬 Broadcasts commit messages to all subscribers
- 🗂️ Stores chat IDs in a local JSON file
- 🔒 Easy to extend with `/stop`, multi-repo support, or database storage

---

## 🛠️ Tech Stack

- Node.js
- Express
- node-telegram-bot-api
- GitHub Webhooks
- JSON-based storage

---

## 📦 Installation

```bash
git clone https://github.com/yourusername/git-tracker-bot.git
cd git-tracker-bot
npm install
