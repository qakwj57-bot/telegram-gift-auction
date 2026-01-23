import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class BotService implements OnModuleInit, OnModuleDestroy {
  private bot: Telegraf;

  async onModuleInit() {
    const token = process.env.BOT_TOKEN;

    console.log('BOT_TOKEN =', token ? 'OK (hidden)' : 'UNDEFINED');

    if (!token) {
      console.error('❌ BOT_TOKEN is not defined');
      return;
    }

    this.bot = new Telegraf(token);

    // 💥 ОБЯЗАТЕЛЬНО: сбрасываем webhook / другие getUpdates
    await this.bot.telegram.deleteWebhook({ drop_pending_updates: true });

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
