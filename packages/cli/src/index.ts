import { Command } from "commander";
import { sendTelegramMessage } from "@pingme/core";

const program = new Command();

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

    try {
      const result = await sendTelegramMessage({
        botToken,
        chatId,
        message,
      });

      console.log(
        `Sent Telegram message to chat ${result.chatId} with message Id ${result.messageId}`,
      );
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      console.log(`Telegram API request failed: ${detail}`);
      process.exit(1);
    }
  });

program.parseAsync(process.argv);
