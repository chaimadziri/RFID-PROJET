import { ApiProperty } from '@nestjs/swagger';

export class LotSnapshotDto {
  @ApiProperty({ example: 'lot-001' })
  id: string;

  @ApiProperty({ example: 'RFID-4A8B-C3D2' })
  rfidTag: string;

  @ApiProperty({ enum: ['in-transit', 'arrived', 'pending', 'error'] })
  status: string;

  @ApiProperty({ example: 'warehouseB' })
  currentStation: string;

  @ApiProperty({ example: 'assemblyLine3', nullable: true })
  nextStation: string | null;

  @ApiProperty({ example: 0.45 })
  progress: number;
}

export class HistorySnapshotDto {
  @ApiProperty({ example: 'snap-1712345678000' })
  id: string;

  @ApiProperty({ example: '2026-04-07T10:30:00.000Z' })
  timestamp: string;

  @ApiProperty({ type: [LotSnapshotDto] })
  lots: LotSnapshotDto[];
}
