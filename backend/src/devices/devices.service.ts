import { Injectable } from '@nestjs/common';
import { DeviceDto } from './dto/device.dto.js';

@Injectable()
export class DevicesService {
  private readonly devices: DeviceDto[] = [
    { id: 'dev-001', name: 'RFID Reader A1', status: 'online', lastSeen: '2026-04-03T10:30:00Z' },
    { id: 'dev-002', name: 'RFID Reader A2', status: 'online', lastSeen: '2026-04-03T10:29:45Z' },
    { id: 'dev-003', name: 'RFID Reader B1', status: 'offline', lastSeen: '2026-04-03T08:15:00Z' },
    { id: 'dev-004', name: 'RFID Gate Scanner', status: 'online', lastSeen: '2026-04-03T10:30:02Z' },
    { id: 'dev-005', name: 'Handheld Reader H1', status: 'error', lastSeen: '2026-04-03T09:45:00Z' },
    { id: 'dev-006', name: 'RFID Reader C1', status: 'online', lastSeen: '2026-04-03T10:28:30Z' },
  ];

  findAll(): DeviceDto[] {
    return [...this.devices];
  }
}
