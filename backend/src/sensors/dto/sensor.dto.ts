import { ApiProperty } from '@nestjs/swagger';

export class SensorDto {
  @ApiProperty({ example: 'sen-001' })
  id: string;

  @ApiProperty({ example: 'temperature' })
  type: string;

  @ApiProperty({ example: 23.5 })
  value: number;

  @ApiProperty({ example: 'dev-001' })
  deviceId: string;
}
