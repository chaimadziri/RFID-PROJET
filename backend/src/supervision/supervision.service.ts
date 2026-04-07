import { Injectable } from '@nestjs/common';
import { DevicesService } from '../devices/devices.service.js';
import { SensorsService } from '../sensors/sensors.service.js';
import { AlarmsService } from '../alarms/alarms.service.js';
import { LotsService } from '../lots/lots.service.js';
import { SupervisionOverviewDto } from './dto/supervision-overview.dto.js';

@Injectable()
export class SupervisionService {
  constructor(
    private readonly devicesService: DevicesService,
    private readonly sensorsService: SensorsService,
    private readonly alarmsService: AlarmsService,
    private readonly lotsService: LotsService,
  ) {}

  getOverview(): SupervisionOverviewDto {
    const devices = this.devicesService.findAll();
    const sensors = this.sensorsService.findAll();
    const alarms = this.alarmsService.findAll();
    const lots = this.lotsService.findAll();

    return {
      totalDevices: devices.length,
      onlineDevices: devices.filter((d) => d.status === 'online').length,
      activeSensors: sensors.length,
      activeAlarms: alarms.length,
      lotsInTransit: lots.filter((l) => l.status === 'in-transit').length,
    };
  }
}
