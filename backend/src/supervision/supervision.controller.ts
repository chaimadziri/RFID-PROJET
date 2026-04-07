import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SupervisionService } from './supervision.service.js';
import { SupervisionOverviewDto } from './dto/supervision-overview.dto.js';

@ApiTags('Supervision')
@Controller('supervision')
export class SupervisionController {
  constructor(private readonly supervisionService: SupervisionService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Get supervision overview with aggregated stats' })
  @ApiOkResponse({ type: SupervisionOverviewDto })
  getOverview(): SupervisionOverviewDto {
    return this.supervisionService.getOverview();
  }
}
