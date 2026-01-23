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

  // 🧠 СТАРЫЙ МЕТОД (ОСТАВЛЯЕМ)
  @Post()
  create(@Body() body: {
    title: string;
    startPrice: number;
    endAt: string;
  }) {
    return this.auctionService.create({
      title: body.title,
      startPrice: body.startPrice,
      endAt: new Date(body.endAt),
    });
  }

  // 🆕 DEMO МЕТОД
  @Post('demo-create')
  createDemo(@Body() body: {
    title: string;
    startPrice: number;
  }) {
    return this.auctionService.createDemo(
      body.title,
      body.startPrice,
    );
  }
}
