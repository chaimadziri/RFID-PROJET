import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import {
  HistorySnapshotDto,
  LotSnapshotDto,
} from './dto/history-snapshot.dto.js';
import { LotsService } from '../lots/lots.service.js';
import { Database, open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

@Injectable()
export class HistoryService implements OnModuleInit {
  private readonly logger = new Logger(HistoryService.name);
  private readonly MAX_SNAPSHOTS = 500;
  private db: Database | null = null;
  private dbInitPromise: Promise<void> | null = null;
  private readonly dbPath = resolve(
    process.cwd(),
    process.env.HISTORY_DB_PATH ?? 'data/history.sqlite',
  );

  constructor(private readonly lotsService: LotsService) {}

  async onModuleInit(): Promise<void> {
    await this.ensureDbInitialized();
  }

  private async ensureDbInitialized(): Promise<void> {
    if (this.db) {
      return;
    }
    if (this.dbInitPromise) {
      await this.dbInitPromise;
      return;
    }

    this.dbInitPromise = (async () => {
      mkdirSync(dirname(this.dbPath), { recursive: true });
      this.db = await open({
        filename: this.dbPath,
        driver: sqlite3.Database,
      });

      await this.db.exec(`
        CREATE TABLE IF NOT EXISTS history_snapshots (
          id TEXT PRIMARY KEY,
          timestamp TEXT NOT NULL,
          lots_json TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_history_snapshots_timestamp
        ON history_snapshots(timestamp DESC);
      `);
      this.logger.log(`History DB initialized at ${this.dbPath}`);
    })();

    try {
      await this.dbInitPromise;
    } finally {
      this.dbInitPromise = null;
    }
  }

  private async getDb(): Promise<Database> {
    await this.ensureDbInitialized();
    return this.db!;
  }

  /**
   * Appelé par le scheduler toutes les 30s.
   * Capture l'état courant de tous les lots avec la date/heure système.
   */
  async recordSnapshot(): Promise<void> {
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

    const db = await this.getDb();
    await db.run(
      `
      INSERT INTO history_snapshots (id, timestamp, lots_json)
      VALUES (?, ?, ?)
      `,
      snapshot.id,
      snapshot.timestamp,
      JSON.stringify(snapshot.lots),
    );
    await db.run(
      `
      DELETE FROM history_snapshots
      WHERE id IN (
        SELECT id
        FROM history_snapshots
        ORDER BY timestamp DESC
        LIMIT -1 OFFSET ?
      )
      `,
      this.MAX_SNAPSHOTS,
    );

    this.logger.log(
      `Snapshot enregistré à ${snapshot.timestamp} — ${snapshot.lots.length} lots`,
    );
  }

  async findAll(): Promise<HistorySnapshotDto[]> {
    const db = await this.getDb();
    const rows = await db.all<
      {
        id: string;
        timestamp: string;
        lots_json: string;
      }[]
    >(
      `
      SELECT id, timestamp, lots_json
      FROM history_snapshots
      ORDER BY timestamp DESC
      `,
    );

    // Retourner du plus récent au plus ancien
    return rows.map((row) => ({
      id: row.id,
      timestamp: row.timestamp,
      lots: JSON.parse(row.lots_json) as LotSnapshotDto[],
    }));
  }
}
