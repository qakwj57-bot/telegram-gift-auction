import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class BotService implements OnModuleInit, OnModuleDestroy {
  private bot?: Telegraf;

  async onModuleInit() {
    // 🔒 На Render бот ОТКЛЮЧЕН (чтобы не было 409 Conflict)
    if (process.env.RENDER === 'true') {
      console.log('🤖 Telegram bot disabled on Render');
      return;
    }

    const token = process.env.BOT_TOKEN;

    if (!token) {
      console.log('🤖 BOT_TOKEN not set, bot skipped');
      return;
    }

    this.bot = new Telegraf(token);

    // сброс возможных webhook / getUpdates
    await this.bot.telegram.deleteWebhook({
      drop_pending_updates: true,
    });

    this.bot.start((ctx) => {
      ctx.reply('🤖 Bot is alive, backend works');
    });

    await this.bot.launch();
    console.log('🚀 Telegram bot launched');
  }

  async onModuleDestroy() {
    if (this.bot) {
      await this.bot.stop();
      console.log('🛑 Telegram bot stopped');
    }
  }
}
