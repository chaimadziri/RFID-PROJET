import { Injectable, Logger } from '@nestjs/common';
import { HistorySnapshotDto } from './dto/history-snapshot.dto.js';
import { LotsService } from '../lots/lots.service.js';

@Injectable()
export class HistoryService {
  private readonly logger = new Logger(HistoryService.name);
  private readonly snapshots: HistorySnapshotDto[] = [];
  private readonly MAX_SNAPSHOTS = 500;

  constructor(private readonly lotsService: LotsService) {}

  /**
   * Appelé par le scheduler toutes les 30s.
   * Capture l'état courant de tous les lots avec la date/heure système.
   */
  recordSnapshot(): void {
    const now = new Date();
    const mapData = this.lotsService.getMap();

    const snapshot: HistorySnapshotDto = {
      id: `snap-${now.getTime()}`,
      timestamp: now.toISOString(),
      lots: mapData.lots.map((lot) => ({
        id: lot.id,
        rfidTag: lot.rfidTag,
        status: lot.status,
        currentStation: lot.currentStation,
        nextStation: lot.nextStation,
        progress: Math.round(lot.progress * 100) / 100,
      })),
    };

    this.snapshots.push(snapshot);

    // Garder seulement les MAX_SNAPSHOTS derniers (≈ 4h à 30s/snap)
    if (this.snapshots.length > this.MAX_SNAPSHOTS) {
      this.snapshots.shift();
    }

    this.logger.log(
      `Snapshot enregistré à ${snapshot.timestamp} — ${snapshot.lots.length} lots`,
    );
  }

  findAll(): HistorySnapshotDto[] {
    // Retourner du plus récent au plus ancien
    return [...this.snapshots].reverse();
  }
}
