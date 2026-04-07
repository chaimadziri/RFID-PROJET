import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { HistoryService } from './history.service.js';
import { HistorySnapshotDto } from './dto/history-snapshot.dto.js';

@ApiTags('History')
@Controller('history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @Get()
  @ApiOperation({ summary: 'Get all location history snapshots (newest first)' })
  @ApiOkResponse({ type: [HistorySnapshotDto] })
  async findAll(): Promise<HistorySnapshotDto[]> {
    return this.historyService.findAll();
  }
}
