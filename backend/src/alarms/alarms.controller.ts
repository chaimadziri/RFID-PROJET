import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AlarmsService } from './alarms.service.js';
import { AlarmDto } from './dto/alarm.dto.js';

@ApiTags('Alarms')
@Controller('alarms')
export class AlarmsController {
  constructor(private readonly alarmsService: AlarmsService) {}

  @Get()
  @ApiOperation({ summary: 'List all alarms' })
  @ApiOkResponse({ type: [AlarmDto] })
  findAll(): AlarmDto[] {
    return this.alarmsService.findAll();
  }
}
