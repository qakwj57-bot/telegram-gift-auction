import {
  Controller,
  Get,
  Post,
  Param,
  Body,
} from '@nestjs/common';
import { AuctionService } from './auction.service';

@Controller('auctions')
export class AuctionController {
  constructor(
    private readonly auctionService: AuctionService,
  ) {}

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

  // 🆕 СОЗДАНИЕ АУКЦИОНА (ДЛЯ DEMO)
  @Post()
  create(
    @Body() body: { title: string; startPrice: number },
  ) {
    if (!body?.title || !body?.startPrice) {
      return {
        error: 'title и startPrice обязательны',
        example: {
          title: 'Demo Auction',
          startPrice: 500,
        },
      };
    }

    return this.auctionService.create(
      body.title,
      body.startPrice,
    );
  }

  // 🔥 ставка
  @Post(':id/bid')
  placeBid(
    @Param('id') id: string,
    @Body() body: { amount: number; userId: string },
  ) {
    if (!body || !body.amount || !body.userId) {
      return {
        error: 'amount и userId обязательны',
        example: {
          amount: 100,
          userId: 'demo-user',
        },
      };
    }

    return this.auctionService.placeBid(
      id,
      body.amount,
      body.userId,
    );
  }
}
