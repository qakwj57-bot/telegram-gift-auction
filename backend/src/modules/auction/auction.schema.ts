import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuctionDocument = Auction & Document;

@Schema({ timestamps: true })
export class Auction {
  // 📛 Название лота
  @Prop({ required: true, trim: true })
  title: string;

  // 💰 Стартовая цена
  @Prop({ required: true, min: 1 })
  startPrice: number;

  // 💰 Текущая цена
  @Prop({ required: true, default: 0 })
  currentPrice: number;

  // ⏰ Дата окончания
  @Prop({ required: true })
  endAt: Date;

  // ✅ Активен ли аукцион
  @Prop({ default: true })
  isActive: boolean;

  // ⏳ Было ли продление (anti-sniping)
  @Prop({ default: false })
  extended: boolean;

  // 👤 ПОСЛЕДНИЙ пользователь (используется в сервисе)
  @Prop({ type: String, default: null })
  lastBidUser: string | null;

  // 👤 Текущий лидер ставки (старое поле — оставляем)
  @Prop({ type: String, default: null })
  currentBidder: string | null;

  // 🏆 Победитель
  @Prop({ type: String, default: null })
  winner: string | null;

  // 💵 Финальная цена
  @Prop({ type: Number, default: null })
  finalPrice: number | null;

  // 📜 История ставок
  @Prop({
    type: [
      {
        userId: { type: String, required: true },
        amount: { type: Number, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    default: [],
  })
  bidHistory: {
    userId: string;
    amount: number;
    createdAt: Date;
  }[];
}

export const AuctionSchema = SchemaFactory.createForClass(Auction);
