import TelegramBot from "node-telegram-bot-api";

export function registerHandlers(bot: TelegramBot) {
  bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    if (!text) {
      return;
    }

    await bot.sendMessage(chatId, `Ты написал: ${text}`);
  });
}
