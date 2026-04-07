import { Injectable } from '@nestjs/common';
import { AlarmDto } from './dto/alarm.dto.js';

@Injectable()
export class AlarmsService {
  private readonly alarms: AlarmDto[] = [
    { id: 'alm-001', message: 'Temperature threshold exceeded on Reader A1', severity: 'high', timestamp: '2026-04-03T10:32:00Z' },
    { id: 'alm-002', message: 'Signal loss on Reader B1', severity: 'critical', timestamp: '2026-04-03T08:15:05Z' },
    { id: 'alm-003', message: 'Low battery on Handheld H1', severity: 'medium', timestamp: '2026-04-03T09:45:10Z' },
    { id: 'alm-004', message: 'Humidity above normal range on Reader C1', severity: 'low', timestamp: '2026-04-03T10:20:00Z' },
    { id: 'alm-005', message: 'Reader A2 firmware update available', severity: 'low', timestamp: '2026-04-03T07:00:00Z' },
  ];

  findAll(): AlarmDto[] {
    return [...this.alarms];
  }
}
