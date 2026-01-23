import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Auction, AuctionDocument } from './schemas/auction.schema';

@Injectable()
export class AuctionService {
  constructor(
    @InjectModel(Auction.name)
    private auctionModel: Model<AuctionDocument>,
  ) {}

  // 📄 все аукционы
  async findAll() {
    return this.auctionModel.find().sort({ createdAt: -1 });
  }

  // 📄 один аукцион
  async findOne(id: string) {
    const auction = await this.auctionModel.findById(id);
    if (!auction) {
      throw new NotFoundException('Аукцион не найден');
    }
    return auction;
  }

  // 🧠 СТАРЫЙ МЕТОД (НЕ ТРОГАЕМ)
  async create(data: {
    title: string;
    startPrice: number;
    endAt: Date;
  }) {
    const auction = new this.auctionModel({
      title: data.title,
      startPrice: data.startPrice,
      currentPrice: data.startPrice,
      endAt: data.endAt,
      isActive: true,
      extended: false,
    });

    return auction.save();
  }

  // 🆕 DEMO СОЗДАНИЕ (БЕЗ ЛОМКИ СТАРОГО)
  async createDemo(title: string, startPrice: number) {
    const endAt = new Date(Date.now() + 60 * 60 * 1000); // +1 час

    const auction = new this.auctionModel({
      title,
      startPrice,
      currentPrice: startPrice,
      endAt,
      isActive: true,
      extended: false,
    });

    return auction.save();
  }

  // 🔥 СТАВКА (SAFE DEMO)
  async placeBid(auctionId: string, amount: number, userId: string) {
    const auction = await this.auctionModel.findById(auctionId);

    if (!auction) {
      throw new NotFoundException('Аукцион не найден');
    }

    if (!auction.isActive) {
      throw new BadRequestException('Аукцион завершён');
    }

    if (amount <= auction.currentPrice) {
      throw new BadRequestException('Ставка должна быть больше текущей');
    }

    // обновляем цену и пользователя
    auction.currentPrice = amount;
    auction.lastBidUser = userId;
    auction.currentBidder = userId;

    // сохраняем историю ставок (ВАЖНО)
    auction.bidHistory.push({
      userId,
      amount,
      createdAt: new Date(),
    });

    // ⏳ anti-sniping
    const now = new Date();
    const diff = auction.endAt.getTime() - now.getTime();

    if (diff < 60 * 1000 && !auction.extended) {
      auction.endAt = new Date(auction.endAt.getTime() + 60 * 1000);
      auction.extended = true;
    }

    return auction.save();
  }
}
