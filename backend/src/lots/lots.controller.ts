import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LotsService } from './lots.service.js';
import { LotDto } from './dto/lot.dto.js';
import { LotMapDto } from './dto/lot-map.dto.js';

@ApiTags('Lots')
@Controller('lots')
export class LotsController {
  constructor(private readonly lotsService: LotsService) {}

  @Get()
  @ApiOperation({ summary: 'List all tracked lots' })
  @ApiOkResponse({ type: [LotDto] })
  findAll(): LotDto[] {
    return this.lotsService.findAll();
  }

  @Get('map')
  @ApiOperation({ summary: 'Get factory map with real-time lot positions' })
  @ApiOkResponse({ type: LotMapDto })
  getMap(): LotMapDto {
    return this.lotsService.getMap();
  }
}
