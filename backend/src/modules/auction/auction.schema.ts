import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuctionDocument = Auction & Document;

@Schema({ timestamps: true })
export class Auction {
  @Prop({ required: true })
  title: string;

  // стартовая цена (для demo-create)
  @Prop({ required: true, min: 0 })
  startPrice: number;

  // текущая цена (чтобы старый код не падал)
  @Prop({ default: 0 })
  currentPrice: number;

  // статус аукциона
  @Prop({
    enum: ['active', 'finished'],
    default: 'active',
  })
  status: 'active' | 'finished';

  // id победителя (опционально)
  @Prop({ default: null })
  winnerId: string | null;
}

export const AuctionSchema = SchemaFactory.createForClass(Auction);
