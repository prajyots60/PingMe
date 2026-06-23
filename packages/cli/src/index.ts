import { Command } from "commander";

const program = new Command();

type TelegramResponse = {
  ok: boolean;
  result?: {
    message_id?: string;
  };
  description?: string;
};

program
  .name("pingme")
  .description("PingMe CLI")
  .command("telegram")
  .description("Send message to telegram")
  .argument("<chatId>", "Telegram chat ID")
  .argument("<message>", "Message to send")
  .action(async (chatId: string, message: string) => {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      console.error("TELEGRAM_BOT_TOKEN is not defined");
      process.exit(1);
    }

    if (!chatId) {
      console.error("Missing Telegram Chat ID");
      process.exit(1);
    }

    if (!message) {
      console.error("Missing Telegram Message");
      process.exit(1);
    }

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });

    const data: TelegramResponse = await response.json();

    if (!data.ok || !response.ok) {
      console.error(
        "Telegram API Error:",
        data.description || response.statusText,
      );
      process.exit(1);
    }

    const messageId = data.result?.message_id;

    if (!messageId) {
      console.error("Message ID not found");
      process.exit(1);
    }

    console.log(
      `Sent Telegram message to chat ${chatId} with message ID ${messageId}`,
    );
  });

program.parseAsync(process.argv);
