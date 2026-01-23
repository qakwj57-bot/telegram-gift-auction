import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { AuctionService } from './auction.service';

@Controller('auctions')
export class AuctionController {
  constructor(private readonly auctionService: AuctionService) {}

  // 📄 все аукционы
  @Get()
  findAll() {
    return this.auctionService.findAll();
  }

  // 📄 один аукцион
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.auctionService.findOne(id);
  }

  // 🧠 СТАРЫЙ create (НЕ ТРОГАЕМ)
  @Post()
  create(
    @Body()
    body: {
      title: string;
      startPrice: number;
      endAt: string;
    },
  ) {
    return this.auctionService.create({
      title: body.title,
      startPrice: body.startPrice,
      endAt: new Date(body.endAt),
    });
  }

  // 🆕 DEMO СОЗДАНИЕ (ПРОСТО И БЕЗОПАСНО)
  @Post('demo-create')
  createDemo(
    @Body()
    body: {
      title: string;
      startPrice: number;
    },
  ) {
    return this.auctionService.createDemo(
      body.title,
      body.startPrice,
    );
  }

  // 🔥 ставка
  @Post(':id/bid')
  placeBid(
    @Param('id') id: string,
    @Body()
    body: {
      amount: number;
      userId: string;
    },
  ) {
    return this.auctionService.placeBid(
      id,
      body.amount,
      body.userId,
    );
  }
}
