import { ApiProperty } from '@nestjs/swagger';

export class StationDto {
  @ApiProperty({ example: 'receiving' })
  id: string;

  @ApiProperty({ example: 'Receiving Dock' })
  name: string;

  @ApiProperty({ example: 80 })
  x: number;

  @ApiProperty({ example: 200 })
  y: number;
}

export class ConnectionDto {
  @ApiProperty({ example: 'receiving' })
  from: string;

  @ApiProperty({ example: 'warehouseA' })
  to: string;
}

export class LotPositionDto {
  @ApiProperty({ example: 'lot-001' })
  id: string;

  @ApiProperty({ example: 'RFID-4A8B-C3D2' })
  rfidTag: string;

  @ApiProperty({ enum: ['in-transit', 'arrived', 'pending', 'error'] })
  status: 'in-transit' | 'arrived' | 'pending' | 'error';

  @ApiProperty({ example: 'warehouseB' })
  currentStation: string;

  @ApiProperty({ example: 'assemblyLine3', nullable: true })
  nextStation: string | null;

  @ApiProperty({ example: 0.45, description: '0-1 progress between current and next station' })
  progress: number;
}

export class LotMapDto {
  @ApiProperty({ type: [StationDto] })
  stations: StationDto[];

  @ApiProperty({ type: [ConnectionDto] })
  connections: ConnectionDto[];

  @ApiProperty({ type: [LotPositionDto] })
  lots: LotPositionDto[];
}
