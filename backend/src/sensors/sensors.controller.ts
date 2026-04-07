import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SensorsService } from './sensors.service.js';
import { SensorDto } from './dto/sensor.dto.js';

@ApiTags('Sensors')
@Controller('sensors')
export class SensorsController {
  constructor(private readonly sensorsService: SensorsService) {}

  @Get()
  @ApiOperation({ summary: 'List all sensors' })
  @ApiOkResponse({ type: [SensorDto] })
  findAll(): SensorDto[] {
    return this.sensorsService.findAll();
  }
}
