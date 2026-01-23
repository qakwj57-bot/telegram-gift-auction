import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class BotService implements OnModuleInit, OnModuleDestroy {
  private bot!: Telegraf;

  onModuleInit() {
    const token = process.env.BOT_TOKEN;
    console.log('BOT_TOKEN =', process.env.BOT_TOKEN);

    if (!token) {
      console.error('❌ BOT_TOKEN is not defined');
      return;
    }

    this.bot = new Telegraf(token);

    this.bot.start((ctx) =>
      ctx.reply('🤖 Bot is alive, backend works'),
    );

    this.bot.launch().then(() => {
      console.log('🤖 Telegram bot launched');
    });
  }

  async onModuleDestroy() {
    if (this.bot) {
      await this.bot.stop();
    }
  }
