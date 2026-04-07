import { ApiProperty } from '@nestjs/swagger';

export class AlarmDto {
  @ApiProperty({ example: 'alm-001' })
  id: string;

  @ApiProperty({ example: 'Temperature threshold exceeded on Reader A1' })
  message: string;

  @ApiProperty({
    enum: ['low', 'medium', 'high', 'critical'],
    example: 'high',
  })
  severity: 'low' | 'medium' | 'high' | 'critical';

  @ApiProperty({ example: '2026-04-03T10:32:00Z' })
  timestamp: string;
}
