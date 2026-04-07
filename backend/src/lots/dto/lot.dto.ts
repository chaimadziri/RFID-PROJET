import { ApiProperty } from '@nestjs/swagger';

export class LotDto {
  @ApiProperty({ example: 'lot-001' })
  id: string;

  @ApiProperty({ example: 'RFID-4A8B-C3D2' })
  rfidTag: string;

  @ApiProperty({ example: 'Warehouse B' })
  destination: string;

  @ApiProperty({
    enum: ['in-transit', 'arrived', 'pending', 'error'],
    example: 'in-transit',
  })
  status: 'in-transit' | 'arrived' | 'pending' | 'error';
}
