import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuctionDocument = Auction & Document;

@Schema({ timestamps: true })
export class Auction {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  startPrice: number;

  @Prop({ required: true })
  currentPrice: number;

  @Prop({ required: true })
  endAt: Date;

  // ✅ ACTIVE / CLOSED
  @Prop({ default: true })
  isActive: boolean;

  // ✅ ANTI-SNIPING FLAG
  @Prop({ default: false })
  extended: boolean;

  // ✅ LAST BID USER
  @Prop({ default: null })
  lastBidUser: string | null;
}

export const AuctionSchema = SchemaFactory.createForClass(Auction);
