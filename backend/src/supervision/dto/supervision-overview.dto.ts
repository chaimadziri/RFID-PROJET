import { ApiProperty } from '@nestjs/swagger';

export class SupervisionOverviewDto {
  @ApiProperty({ example: 6 })
  totalDevices: number;

  @ApiProperty({ example: 4 })
  onlineDevices: number;

  @ApiProperty({ example: 8 })
  activeSensors: number;

  @ApiProperty({ example: 3 })
  activeAlarms: number;

  @ApiProperty({ example: 5 })
  lotsInTransit: number;
}
