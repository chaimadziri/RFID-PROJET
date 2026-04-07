import { Module } from '@nestjs/common';
import { SupervisionController } from './supervision.controller.js';
import { SupervisionService } from './supervision.service.js';
import { DevicesModule } from '../devices/devices.module.js';
import { SensorsModule } from '../sensors/sensors.module.js';
import { AlarmsModule } from '../alarms/alarms.module.js';
import { LotsModule } from '../lots/lots.module.js';

@Module({
  imports: [DevicesModule, SensorsModule, AlarmsModule, LotsModule],
  controllers: [SupervisionController],
  providers: [SupervisionService],
})
export class SupervisionModule {}
