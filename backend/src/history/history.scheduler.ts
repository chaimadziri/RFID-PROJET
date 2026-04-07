import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { HistoryService } from './history.service.js';

@Injectable()
export class HistoryScheduler implements OnModuleInit {
  private readonly logger = new Logger(HistoryScheduler.name);
  private readonly INTERVAL_MS = 30_000; // 30 secondes

  constructor(private readonly historyService: HistoryService) {}

  onModuleInit(): void {
    this.logger.log('Scheduler démarré — snapshot toutes les 30s');
    // Premier snapshot immédiat au démarrage
    this.historyService.recordSnapshot();
    // Puis toutes les 30s
    setInterval(() => {
      this.historyService.recordSnapshot();
    }, this.INTERVAL_MS);
  }
}
