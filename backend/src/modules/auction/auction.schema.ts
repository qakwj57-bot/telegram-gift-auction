import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AuctionDocument = Auction & Document;

@Schema({ timestamps: true })
export class Auction {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  startingPrice: number;

  @Prop({ default: 0 })
  currentPrice: number;

  @Prop({ type: Types.ObjectId, default: null })
  currentBidder: Types.ObjectId | null;

  @Prop({
    type: [
      {
        bidder: { type: Types.ObjectId, ref: 'User' },
        amount: { type: Number },
        createdAt: { type: Date },
      },
    ],
    default: [],
  })
  bidHistory: {
    bidder: Types.ObjectId;
    amount: number;
    createdAt: Date;
  }[];

  @Prop({ required: true })
  endAt: Date;

  @Prop({ default: false })
  isFinished: boolean;
}

export const AuctionSchema = SchemaFactory.createForClass(Auction);
