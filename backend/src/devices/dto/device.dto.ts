import { ApiProperty } from '@nestjs/swagger';

export class DeviceDto {
  @ApiProperty({ example: 'dev-001' })
  id: string;

  @ApiProperty({ example: 'RFID Reader A1' })
  name: string;

  @ApiProperty({ enum: ['online', 'offline', 'error'], example: 'online' })
  status: 'online' | 'offline' | 'error';

  @ApiProperty({ example: '2026-04-03T10:30:00Z' })
  lastSeen: string;
}
