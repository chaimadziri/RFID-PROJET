import { Injectable } from '@nestjs/common';
import { SensorDto } from './dto/sensor.dto.js';

@Injectable()
export class SensorsService {
  private readonly sensors: SensorDto[] = [
    { id: 'sen-001', type: 'temperature', value: 23.5, deviceId: 'dev-001' },
    { id: 'sen-002', type: 'humidity', value: 45.2, deviceId: 'dev-001' },
    { id: 'sen-003', type: 'temperature', value: 21.8, deviceId: 'dev-002' },
    { id: 'sen-004', type: 'signal-strength', value: -42, deviceId: 'dev-002' },
    { id: 'sen-005', type: 'temperature', value: 26.1, deviceId: 'dev-004' },
    { id: 'sen-006', type: 'vibration', value: 0.03, deviceId: 'dev-004' },
    { id: 'sen-007', type: 'humidity', value: 52.7, deviceId: 'dev-006' },
    { id: 'sen-008', type: 'signal-strength', value: -67, deviceId: 'dev-005' },
  ];

  findAll(): SensorDto[] {
    return [...this.sensors];
  }
}
