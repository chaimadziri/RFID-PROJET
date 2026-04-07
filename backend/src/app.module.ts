import { Module } from '@nestjs/common';
import { DevicesModule } from './devices/devices.module.js';
import { SensorsModule } from './sensors/sensors.module.js';
import { AlarmsModule } from './alarms/alarms.module.js';
import { LotsModule } from './lots/lots.module.js';
import { SupervisionModule } from './supervision/supervision.module.js';
import { HistoryModule } from './history/history.module.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [
    DevicesModule,
    SensorsModule,
    AlarmsModule,
    LotsModule,
    SupervisionModule,
    HistoryModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
