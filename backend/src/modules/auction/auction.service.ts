import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Auction, AuctionDocument } from './auction.schema';

@Injectable()
export class AuctionService {
  constructor(
    @InjectModel(Auction.name)
    private auctionModel: Model<AuctionDocument>,
  ) {}

  // ✅ CREATE AUCTION (DEMO)
  async create(data: {
    title: string;
    startingPrice: number;
    endAt: Date;
  }) {
    const auction = new this.auctionModel({
      title: data.title,
      startPrice: data.startingPrice,
      currentPrice: data.startingPrice,
      endAt: data.endAt,
      isActive: true,
    });

    return auction.save();
  }

  // ✅ GET ALL
  async findAll() {
    return this.auctionModel.find().sort({ createdAt: -1 }).exec();
  }

  // ✅ GET ONE
  async findById(id: string) {
    const auction = await this.auctionModel.findById(id).exec();
    if (!auction) throw new NotFoundException('Auction not found');
    return auction;
  }

  // ✅ PLACE BID (ANTI-SNIPING BASIC)
  async placeBid(
    auctionId: string,
    bidderId: string,
    amount: number,
  ) {
    const auction = await this.auctionModel.findById(auctionId).exec();
    if (!auction) throw new NotFoundException('Auction not found');

    if (!auction.isActive) {
      throw new BadRequestException('Auction ended');
    }

    if (amount <= auction.currentPrice) {
      throw new BadRequestException('Bid too low');
    }

    // anti-sniping: если меньше 1 мин — продлеваем
    const now = new Date();
    const diff = auction.endAt.getTime() - now.getTime();

    if (diff < 60_000) {
      auction.endAt = new Date(auction.endAt.getTime() + 60_000);
      auction.extended = true;
    }

    auction.currentPrice = amount;
    auction.lastBidUser = bidderId;

    return auction.save();
  }
}
