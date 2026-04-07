import { Module } from '@nestjs/common';
import { HistoryController } from './history.controller.js';
import { HistoryService } from './history.service.js';
import { HistoryScheduler } from './history.scheduler.js';
import { LotsModule } from '../lots/lots.module.js';

@Module({
  imports: [LotsModule],
  controllers: [HistoryController],
  providers: [HistoryService, HistoryScheduler],
})
export class HistoryModule {}
