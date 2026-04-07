import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Health check' })
  @ApiOkResponse({ schema: { properties: { status: { type: 'string' }, uptime: { type: 'number' } } } })
  check() {
    return { status: 'ok', uptime: process.uptime() };
  }
}
