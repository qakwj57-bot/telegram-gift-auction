	mport { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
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

  @Prop({ type: Types.ObjectId, required: false })
  currentBidder?: Types.ObjectId;

  @Prop({
    type: [
      {
        bidder: { type: Types.ObjectId },
        amount: Number,
        createdAt: Date,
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
  extended: boolean;
}

export const AuctionSchema = SchemaFactory.createForClass(Auction);
