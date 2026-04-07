import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { DevicesService } from './devices.service.js';
import { DeviceDto } from './dto/device.dto.js';

@ApiTags('Devices')
@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Get()
  @ApiOperation({ summary: 'List all RFID devices' })
  @ApiOkResponse({ type: [DeviceDto] })
  findAll(): DeviceDto[] {
    return this.devicesService.findAll();
  }
}
