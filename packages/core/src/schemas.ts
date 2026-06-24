import { z } from "zod";

export const tgMessageInputSchema = z.object({
  chatId: z.string().min(1, "chatId is required"),
  message: z.string().min(1, "message is required"),
});

export const tgMessageOptionSchema = tgMessageInputSchema.extend({
  botToken: z.string().min(1, "botToken is required"),
});

export const tgSendMessageRequestSchema = z.object({
  chat_id: z.string().min(1),
  text: z.string().min(1),
});

export const tgSendMessageResponseSchema = z.object({
  ok: z.boolean(),
  result: z.object({
    message_id: z.number().optional(),
  }),
  description: z.string().optional(),
});

export const tgMessageOutputSchema = z.object({
  ok: z.literal(true),
  chatId: z.string(),
  messageId: z.number(),
});

export type TelegramMessageInput = z.infer<typeof tgMessageInputSchema>;
export type TelegramMessageOptions = z.infer<typeof tgMessageOptionSchema>;
export type TelegramMessageOutput = z.infer<typeof tgMessageOutputSchema>;
