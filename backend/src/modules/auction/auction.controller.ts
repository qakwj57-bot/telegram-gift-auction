import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AuctionService } from './auction.service';

@Controller('auctions')
export class AuctionController {
  constructor(private readonly auctionService: AuctionService) {}

  // 👉 DEMO: создать аукцион
  @Post()
  async createAuction(
    @Body()
    body: {
      title: string;
      startingPrice: number;
      endAt: string;
    },
  ) {
    return this.auctionService.create({
      title: body.title,
      startingPrice: body.startingPrice,
      endAt: new Date(body.endAt),
    });
  }

  // 👉 DEMO: список аукционов
  @Get()
  async getAll() {
    return this.auctionService.findAll();
  }

  // 👉 DEMO: один аукцион
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.auctionService.findById(id);
  }

  // 👉 DEMO: ставка
  @Post(':id/bid')
  async placeBid(
    @Param('id') id: string,
    @Body() body: { bidderId: string; amount: number },
  ) {
    return this.auctionService.placeBid(
      id,
      body.bidderId,
      body.amount,
    );
  }
}
