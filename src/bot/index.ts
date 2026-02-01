import "dotenv/config";
import TelegramBot from "node-telegram-bot-api";
import { registerHandlers } from "./handlers.js";

export function startBot() {
  const token = process.env.BOT_TOKEN;

  if (!token) {
    console.warn("BOT_TOKEN not provided, bot will not start");
    return;
  }

  const bot = new TelegramBot(token, {
    polling: true,
  });

  registerHandlers(bot);

  console.log("Telegram bot started (polling)");
}
